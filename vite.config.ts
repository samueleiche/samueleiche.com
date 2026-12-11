import { defineConfig, type Plugin } from 'vite'

// Adds the Google Analytics tag to index.html in production mode only.
function gtag(): Plugin {
	let mode = ''
	let env: Record<string, string> = {}

	return {
		name: 'gtag',
		configResolved(config) {
			mode = config.mode
			env = config.env
		},
		transformIndexHtml() {
			if (mode !== 'production') {
				return
			}

			const id = env.VITE_GTM_ID ?? ''

			return [
				{
					tag: 'script',
					attrs: { async: true, src: `https://www.googletagmanager.com/gtag/js?id=${id}` },
					injectTo: 'head',
				},
				{
					tag: 'script',
					children: `
						window.dataLayer = window.dataLayer || []
						function gtag() {
							dataLayer.push(arguments)
						}
						gtag('js', new Date())
						gtag('config', '${id}')
					`,
					injectTo: 'head',
				},
			]
		},
	}
}

export default defineConfig({
	plugins: [gtag()],
})
