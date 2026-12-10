import { type JSAnimation, animate, svg as animeSvg } from 'animejs'

// One entry per path of the seal: the S, the arch and the bar of the A, the arch and the middle leg of the M.
const DRAW_DURATIONS = [1100, 450, 250, 500, 300]
const DRAW_OVERLAP = 120

const drawings = new WeakMap<SVGSVGElement, JSAnimation>()

export function animateSeal(seal: SVGSVGElement) {
	seal.classList.add('is-animated')
	seal.addEventListener('click', () => drawings.get(seal)?.reverse())

	drawSeal(seal)
}

function drawSeal(seal: SVGSVGElement) {
	let start = 0
	const delays = DRAW_DURATIONS.map((duration) => {
		const delay = start
		start += duration - DRAW_OVERLAP

		return delay
	})

	const strokes = animeSvg.createDrawable(Array.from(seal.querySelectorAll('path')))

	// A drawing that still runs would fight with the new one.
	drawings.get(seal)?.cancel()
	strokes.forEach((stroke) => stroke.setAttribute('draw', '0 0'))

	const drawing = animate(strokes, {
		draw: ['0 0', '0 1'],
		duration: (_target: unknown, index = 0) => DRAW_DURATIONS[index],
		delay: (_target: unknown, index = 0) => delays[index],
		ease: 'inOutQuad',
		onComplete: (self) => {
			if (self.reversed) {
				self.play()
			}
		},
	})

	drawings.set(seal, drawing)
}
