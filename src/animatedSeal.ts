import { animate, svg as animeSvg } from 'animejs'

// One entry per path of the seal: the S, the arch and the bar of the A, the arch and the middle leg of the M.
const DRAW_DURATIONS = [1100, 450, 250, 500, 300]
const DRAW_OVERLAP = 120

// Each stroke starts shortly before the end of the stroke before it.
const DRAW_DELAYS = DRAW_DURATIONS.map((_duration, index) =>
	DRAW_DURATIONS.slice(0, index).reduce((start, duration) => start + duration - DRAW_OVERLAP, 0),
)

export function animateSeal(seal: SVGSVGElement) {
	seal.classList.add('is-animated')

	const drawing = animate(animeSvg.createDrawable(seal.querySelectorAll('path')), {
		draw: ['0 0', '0 1'],
		duration: (_target: unknown, index = 0) => DRAW_DURATIONS[index],
		delay: (_target: unknown, index = 0) => DRAW_DELAYS[index],
		ease: 'inOutQuad',
		onComplete: (self) => {
			if (self.reversed) {
				self.play()
			}
		},
	})

	seal.addEventListener('click', () => drawing.reverse())
}
