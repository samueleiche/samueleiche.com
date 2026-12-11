// The draw time of each path in milliseconds.
// The paths are the S, the arch and the bar of the A, and the arch and the middle leg of the M.
const DRAW_DURATIONS = [1100, 450, 250, 500, 300]
const DRAW_OVERLAP = 120
// Each stroke starts before the previous stroke ends.
const DRAW_DELAYS = DRAW_DURATIONS.map((_duration, index) => {
	return DRAW_DURATIONS.slice(0, index).reduce((start, duration) => start + duration - DRAW_OVERLAP, 0)
})
const DRAW_TOTAL = Math.max(...DRAW_DURATIONS.map((duration, index) => DRAW_DELAYS[index] + duration))

const easeInOutQuad = (progress: number) => (progress < 0.5 ? 2 * progress ** 2 : 1 - (2 - 2 * progress) ** 2 / 2)

export function animateSeal(seal: SVGSVGElement) {
	const strokes = seal.querySelectorAll('path')

	// The clock only goes up. While it is negative, the drawing runs backward.
	let clock = 0
	let previousFrame: number | undefined

	// The reflection is a `<use>` copy of the seal. It shows attribute changes, but not a Web Animation.
	function render() {
		strokes.forEach((stroke, index) => {
			const progress = Math.min(Math.max((Math.abs(clock) - DRAW_DELAYS[index]) / DRAW_DURATIONS[index], 0), 1)

			stroke.setAttribute('stroke-dashoffset', String(1 - easeInOutQuad(progress)))
		})
	}

	function step(now: number) {
		clock = Math.min(clock + now - (previousFrame ?? now), DRAW_TOTAL)
		previousFrame = now
		render()

		if (clock < DRAW_TOTAL) {
			requestAnimationFrame(step)
		}
	}

	function start() {
		previousFrame = undefined
		requestAnimationFrame(step)
	}

	strokes.forEach((stroke) => {
		stroke.setAttribute('pathLength', '1')
		stroke.setAttribute('stroke-dasharray', '1')
	})
	render()
	seal.classList.add('is-animated')
	start()

	seal.addEventListener('click', () => {
		const isComplete = clock === DRAW_TOTAL

		clock = -clock

		if (isComplete) {
			start()
		}
	})
}
