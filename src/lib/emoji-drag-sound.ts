import { buildChain, defineCue, defineLayer, start } from "@anaarsonist/ruido";

const BASE_FREQUENCY = 165;

export function startEmojiDragSound(initialPan: number) {
	let speed = 0;
	let pan = initialPan;
	let updateVoice: (() => void) | undefined;

	const layer = defineLayer(
		"emoji-drag",
		{ attack: 0.12, decay: 0.1, sustain: 0.8, release: 0.14, peak: 0.045 },
		{},
		(render, envelope) => {
			const { context, time } = render;
			const oscillator = context.createOscillator();
			const panner = context.createStereoPanner();
			const chain = buildChain(
				{ ...render, destination: panner },
				{},
				envelope,
			);

			oscillator.type = "triangle";
			oscillator.frequency.value = BASE_FREQUENCY + speed * 110;
			panner.pan.value = pan;
			oscillator.connect(chain.input);
			panner.connect(render.destination);
			oscillator.start(time);

			updateVoice = () => {
				const now = Math.max(time, context.currentTime);
				oscillator.frequency.cancelScheduledValues(now);
				oscillator.frequency.setTargetAtTime(
					BASE_FREQUENCY + speed * 110,
					now,
					0.025,
				);
				// Return to the resting tone when pointer events stop arriving.
				oscillator.frequency.setTargetAtTime(BASE_FREQUENCY, now + 0.07, 0.09);
				panner.pan.setTargetAtTime(pan, now, 0.025);
			};
			updateVoice();
			return chain.voice([oscillator]);
		},
	);

	const voice = start(defineCue({ layers: [layer], room: 0.3 }), {
		emphasis: "subtle",
	});

	return {
		move(pixelsPerMillisecond: number, position: number) {
			speed = Math.min(1, pixelsPerMillisecond / 1.8);
			pan = position;
			updateVoice?.();
		},
		release() {
			voice.release();
		},
		stop() {
			voice.stop();
		},
	};
}
