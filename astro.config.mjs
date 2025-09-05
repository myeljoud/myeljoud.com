import tailwindcss from '@tailwindcss/vite'
import { defineConfig, fontProviders } from 'astro/config'

export default defineConfig({
	vite: {
		plugins: [tailwindcss()],
	},
	experimental: {
		fonts: [
			{
				name: 'JetBrains Mono',
				cssVariable: '--font-jetbrains-mono',
				provider: fontProviders.fontsource(),
				subsets: ['latin'],
				fallbacks: ['monospace'],
				weights: [400],
			},
		],
	},
})
