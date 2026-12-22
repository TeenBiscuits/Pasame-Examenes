import { createHash, randomUUID } from "node:crypto";
import { mkdir, readFile, rename, rm, writeFile } from "node:fs/promises";
import { dirname, join, relative, resolve, sep } from "node:path";

const root = join(import.meta.dirname, "..");

export function fingerprint(value: unknown) {
	return createHash("sha256").update(JSON.stringify(value)).digest("hex");
}

export async function readIfPresent(path: string) {
	try {
		return await readFile(path);
	} catch (error) {
		if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
		return undefined;
	}
}

export async function writeIfChanged(path: string, value: Buffer) {
	if ((await readIfPresent(path))?.equals(value)) return;
	await mkdir(dirname(path), { recursive: true });
	const temporary = `${path}.${randomUUID()}.tmp`;
	try {
		await writeFile(temporary, value);
		await rename(temporary, path);
	} finally {
		await rm(temporary, { force: true });
	}
}

export async function rendererFingerprint(files: string[]) {
	const inputs = await Promise.all([...files, "pnpm-lock.yaml"].map(async (file) =>
		createHash("sha256").update(await readFile(resolve(root, file))).digest("hex"),
	));
	return fingerprint([process.platform, process.arch, process.versions.node, inputs]);
}

export async function cachedAsset(path: string, key: string, render: () => Promise<Buffer>) {
	// Keep the fingerprint and asset together so concurrent writers cannot mismatch them.
	const projectPath = relative(root, path);
	const publicPrefix = `public${sep}`;
	const cachePath = projectPath.startsWith(publicPrefix) ? projectPath.slice(publicPrefix.length) : projectPath;
	const entry = join(root, ".vercel/cache/pasame-examenes", cachePath);
	const prefix = Buffer.from(`${key}\n`);
	const cached = await readIfPresent(entry);
	if (cached && cached.length > prefix.length && cached.subarray(0, prefix.length).equals(prefix)) {
		await writeIfChanged(path, cached.subarray(prefix.length));
		return false;
	}
	const value = await render();
	await writeIfChanged(entry, Buffer.concat([prefix, value]));
	await writeIfChanged(path, value);
	return true;
}
