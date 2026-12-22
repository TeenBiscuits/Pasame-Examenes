import { createCanvas, GlobalFonts, type Image, loadImage } from "@napi-rs/canvas";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { GraduationCap, Users3 } from "reicon-react";
import {
  readFileSync,
  readdirSync,
  existsSync,
  rmSync,
} from "node:fs";
import { resolve, dirname } from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { cachedAsset, fingerprint, rendererFingerprint, writeIfChanged } from "./generated-asset-cache";
import { isHomepageSubject } from "../src/subjects/visibility";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, "..");
const subjectsDir = resolve(root, "src", "subjects");
const fontsDir = resolve(__dirname, "assets", "fonts");
const ogOutputDir = resolve(root, "public", "og");
const faviconPath = resolve(__dirname, "assets", "og-favicon.svg");

const W = 1200;
const H = 630;
const INSET = 72;
const CONTENT_WIDTH = W - 2 * INSET;

const BG = "#F9FAFB";
const TEXT_PRIMARY = "#111827";
const TEXT_SECONDARY = "#6B7280";
const BUTTON_BG = "#15803D";
const BUTTON_TEXT = "#FFFFFF";
const BADGE_BORDER = "#D1D5DB";
const BADGE_BG = "#FFFFFF";
const BADGE_AUTHORIZED_TEXT = "#15803D";
const BADGE_COMMUNITY_TEXT = "#2563EB";
const BADGE_AUTHORIZED_BG = "#F0FDF4";
const BADGE_AUTHORIZED_BORDER = "#BBF7D0";
const BADGE_COMMUNITY_BG = "#EFF6FF";
const BADGE_COMMUNITY_BORDER = "#93C5FD";

type ContentPolicy = "authorized-exams" | "community-practice";

const require = createRequire(import.meta.url);
const alloPath = require.resolve("allo-font/fonts/webfonts/AlloVariable.woff2");
const emojiFont = resolve(fontsDir, "NotoColorEmoji-Regular.ttf");

async function loadGraphics() {
  if (!GlobalFonts.registerFromPath(alloPath, "Allo")) {
    throw new Error(`Could not register Allo: ${alloPath}`);
  }
  GlobalFonts.registerFromPath(emojiFont, "Noto Color Emoji");
  return Promise.all([
    loadImage(readFileSync(faviconPath)),
    loadImage(renderPolicyIconSvg(true)),
    loadImage(renderPolicyIconSvg(false)),
  ]);
}

function countQuestions(questionsPath: string): number {
  try {
    const content = readFileSync(questionsPath, "utf-8");
    const matches = content.match(/\bid:\s*"/g);
    return matches ? matches.length : 0;
  } catch {
    return 0;
  }
}

function roundedRectPath(
  ctx: ReturnType<ReturnType<typeof createCanvas>["getContext"]>,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function renderPolicyIconSvg(isAuthorized: boolean): Buffer {
  const color = isAuthorized ? BADGE_AUTHORIZED_TEXT : BADGE_COMMUNITY_TEXT;
  const Icon = isAuthorized ? GraduationCap : Users3;
  const svg = renderToStaticMarkup(
    createElement(Icon, { color, size: 28, weight: "Filled" }),
  );

  return Buffer.from(svg.replaceAll("currentColor", color));
}

async function generateOgImage(
  icon: string,
  title: string,
  questionCount: number,
  topicCount: number,
  examCount: number,
  contentPolicy: ContentPolicy,
  favicon: Image,
  authorizedIcon: Image,
  communityIcon: Image,
): Promise<Buffer> {
  const canvas = createCanvas(W, H);
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = BG;
  ctx.fillRect(0, 0, W, H);

  const overlay = ctx.createRadialGradient(
    W / 2,
    H / 2,
    0,
    W / 2,
    H / 2,
    H * 0.55,
  );
  overlay.addColorStop(0, "rgba(255,255,255,1)");
  overlay.addColorStop(0.7, "rgba(255,255,255,0)");
  ctx.fillStyle = overlay;
  ctx.fillRect(0, 0, W, H);

  const logoSize = 96;
  const headerTop = 64;
  ctx.drawImage(favicon, W - INSET - logoSize, headerTop, logoSize, logoSize);

  const emojiCanvas = createCanvas(256, 256);
  const emojiCtx = emojiCanvas.getContext("2d");
  emojiCtx.textBaseline = "alphabetic";
  emojiCtx.font = '400 128px "Noto Color Emoji", sans-serif';
  const emoji = emojiCtx.measureText(icon);
  emojiCtx.fillText(icon, emoji.actualBoundingBoxLeft, 160);

  // The color glyph can have transparent padding inside its reported bounds.
  const pixels = emojiCtx.getImageData(0, 0, emojiCanvas.width, emojiCanvas.height).data;
  let firstPixel = 3;
  while (firstPixel < pixels.length && pixels[firstPixel] === 0) firstPixel += 4;
  const emojiTop = Math.floor(firstPixel / (emojiCanvas.width * 4));
  const logoTopInset = 4;
  ctx.drawImage(emojiCanvas, INSET, headerTop + logoTopInset - emojiTop);

  ctx.fillStyle = TEXT_PRIMARY;
  // Keep the display size across subjects by balancing long titles over two lines.
  const titleSize = 84;
  ctx.font = `800 ${titleSize}px Allo`;
  let titleLines = [title];
  let titleWidth = ctx.measureText(title).width;
  if (titleWidth > CONTENT_WIDTH) {
    const words = title.split(" ");
    for (let split = 1; split < words.length; split++) {
      if (/^(de|e|y)$/i.test(words[split - 1])) continue;
      const first = words.slice(0, split).join(" ");
      const second = words.slice(split).join(" ");
      const width = Math.max(ctx.measureText(first).width, ctx.measureText(second).width);
      if (width < titleWidth) {
        titleLines = [first, second];
        titleWidth = width;
      }
    }
  }

  // Enlarge short single-line titles while keeping generous space to their right.
  const shortTitleWidth = CONTENT_WIDTH * 0.72;
  const maxTitleSize = 118;
  const fittedSize =
    titleWidth < shortTitleWidth && titleLines.length === 1
      ? Math.min(maxTitleSize, Math.floor(titleSize * shortTitleWidth / titleWidth))
      : Math.min(titleSize, Math.floor(titleSize * CONTENT_WIDTH / titleWidth));
  const lineHeight = fittedSize + 8;
  const titleY = 308 - (titleLines.length - 1) * lineHeight / 2;
  ctx.font = `800 ${fittedSize}px Allo`;
  ctx.textBaseline = "middle";
  titleLines.forEach((line, index) => {
    ctx.fillText(line, INSET, titleY + index * lineHeight);
  });

  ctx.font = "400 34px Allo";
  ctx.fillStyle = TEXT_SECONDARY;
  const hasAuthorizedExams = contentPolicy === "authorized-exams";
  const examLabel = hasAuthorizedExams
    ? (examCount === 1 ? "examen" : "exámenes")
    : (examCount === 1 ? "recopilatorio" : "recopilatorios");
  const stats = `${questionCount} ${questionCount === 1 ? "pregunta" : "preguntas"} · ${topicCount} ${topicCount === 1 ? "tema" : "temas"} · ${examCount} ${examLabel}`;
  const statsY = 462;
  const statsTop = statsY - ctx.measureText(stats).actualBoundingBoxAscent;
  ctx.fillText(stats, INSET, statsY);

  const policyLabel = hasAuthorizedExams
    ? "Exámenes verificados"
    : "Recopilatorios comunitarios";
  const badgeX = INSET;
  const footerY = 526;
  const badgeH = 56;
  const badgeY = footerY - badgeH / 2;
  ctx.font = "600 26px Allo";
  const badgeW = Math.ceil(ctx.measureText(policyLabel).width) + 72;
  roundedRectPath(ctx, badgeX, badgeY, badgeW, badgeH, 12);
  ctx.fillStyle = BADGE_BG;
  ctx.fill();
  ctx.strokeStyle = BADGE_BORDER;
  ctx.lineWidth = 2;
  ctx.stroke();

  const iconBadgeX = badgeX + 10;
  const iconBadgeY = footerY - 18;
  roundedRectPath(ctx, iconBadgeX, iconBadgeY, 36, 36, 7);
  ctx.fillStyle = hasAuthorizedExams ? BADGE_AUTHORIZED_BG : BADGE_COMMUNITY_BG;
  ctx.fill();
  ctx.strokeStyle = hasAuthorizedExams
    ? BADGE_AUTHORIZED_BORDER
    : BADGE_COMMUNITY_BORDER;
  ctx.lineWidth = 2;
  ctx.stroke();

  const policyIcon = hasAuthorizedExams ? authorizedIcon : communityIcon;
  ctx.drawImage(policyIcon, iconBadgeX + 4, iconBadgeY + 4, 28, 28);
  ctx.fillStyle = hasAuthorizedExams
    ? BADGE_AUTHORIZED_TEXT
    : BADGE_COMMUNITY_TEXT;
  ctx.textBaseline = "middle";
  ctx.fillText(policyLabel, badgeX + 56, footerY);

  const buttonLabel = "Empezar a practicar";
  ctx.font = "700 30px Allo";
  const btnW = Math.ceil(ctx.measureText(buttonLabel).width) + 64;
  const btnX = W - INSET - btnW;
  const btnY = statsTop;
  const btnH = badgeY + badgeH - btnY;
  roundedRectPath(ctx, btnX, btnY, btnW, btnH, 14);
  ctx.fillStyle = BUTTON_BG;
  ctx.fill();

  ctx.fillStyle = BUTTON_TEXT;
  ctx.textAlign = "center";
  ctx.fillText(buttonLabel, btnX + btnW / 2, btnY + btnH / 2);

  return canvas.encode("png");
}

async function main() {
  const renderer = await rendererFingerprint([
    "scripts/generate-og-images.ts", "scripts/generated-asset-cache.ts",
    faviconPath, alloPath, emojiFont,
  ]);
  let graphics: ReturnType<typeof loadGraphics> | undefined;

  const entries = readdirSync(subjectsDir, { withFileTypes: true });
  const subjectDirs = entries
    .filter((e) => e.isDirectory() && isHomepageSubject(e.name))
    .sort((a, b) => a.name.localeCompare(b.name));

  type SubjectMetaEntry = {
    name: string;
    icon: string;
    questionCount: number;
    topicCount: number;
    examCount: number;
    contentPolicy: ContentPolicy;
    degree: string;
    course: number;
    courseCode: string;
  };

  const results = await Promise.all(
    subjectDirs.map(async (dir) => {
      const subjectId = dir.name;
      const metaPath = resolve(subjectsDir, subjectId, "meta.ts");
      const questionsPath = resolve(subjectsDir, subjectId, "questions.ts");

      if (!existsSync(metaPath)) return null;

      try {
        const mod = (await import(metaPath)) as {
          meta: {
            id: string;
            name: string;
            icon: string;
            topics: unknown[];
            exams: unknown[];
            contentPolicy?: ContentPolicy;
            degree: string;
            course: number;
            courseCode: string;
          };
        };
        const { meta } = mod;

        const questionCount = countQuestions(questionsPath);
        const contentPolicy = meta.contentPolicy ?? "community-practice";
        const inputs = [
          meta.icon, meta.name, questionCount, meta.topics.length,
          meta.exams.length, contentPolicy,
        ] as const;
        const outPath = resolve(ogOutputDir, `${subjectId}.png`);
        const rendered = await cachedAsset(outPath, fingerprint([renderer, inputs]), async () =>
          generateOgImage(...inputs, ...await (graphics ??= loadGraphics())),
        );

        const entry: SubjectMetaEntry = {
          name: meta.name,
          icon: meta.icon,
          questionCount,
          topicCount: meta.topics.length,
          examCount: meta.exams.length,
          contentPolicy,
          degree: meta.degree,
          course: meta.course,
          courseCode: meta.courseCode,
        };
        return { ok: true as const, subjectId, entry, rendered };
      } catch (err) {
        const msg = `${subjectId}: ${err instanceof Error ? err.message : String(err)}`;
        console.error(`  ✗ ${msg}`);
        return { ok: false as const, msg };
      }
    }),
  );

  let generated = 0;
  const failures: string[] = [];
  const subjectsMeta: Record<string, SubjectMetaEntry> = {};

  for (const result of results) {
    if (!result) continue;
    if (result.ok) {
      subjectsMeta[result.subjectId] = result.entry;
      if (result.rendered) generated++;
    } else {
      failures.push(result.msg);
    }
  }


  if (failures.length > 0) {
    throw new Error(
      `Failed to generate ${failures.length} OG image(s):\n  - ${failures.join("\n  - ")}`,
    );
  }
  const metaOutPath = resolve(root, "public", "subjects-meta.json");
  await writeIfChanged(metaOutPath, Buffer.from(JSON.stringify(subjectsMeta, null, 2)));
  for (const entry of readdirSync(ogOutputDir, { withFileTypes: true })) {
    if (entry.isFile() && entry.name.endsWith(".png") && !Object.hasOwn(subjectsMeta, entry.name.slice(0, -4))) {
      rmSync(resolve(ogOutputDir, entry.name), { force: true });
    }
  }
  console.log(`OG: ${generated} generadas, ${Object.keys(subjectsMeta).length - generated} reutilizadas.`);

}

main().catch((err) => {
  console.error("Failed to generate OG images:", err);
  process.exit(1);
});
