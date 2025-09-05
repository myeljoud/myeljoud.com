import ChinguittyLogo from '~/assets/logos/chinguitty-aluminuim-logo-reversed.svg'
import NextLogo from '~/assets/logos/next-technology-logo-reversed.svg'
import SelletyLogo from '~/assets/logos/sellety-logo-reversed.svg'

export const HOME_DOMAIN =
	process.env.NODE_ENV === 'production'
		? 'https://myeljoud.com'
		: 'http://localhost:3000'

export const FAVICON_FOLDER = '/_static/favicons'

export const REFERENCES = [
	{
		alt: 'Next Technology logo reversed',
		src: NextLogo,
		title: 'Next Technology logo reversed',
	},
	{
		alt: 'sellety.com logo reversed',
		src: SelletyLogo,
		title: 'sellety.com logo reversed',
	},
	{
		alt: 'Chinguitty Aluminuim logo reversed',
		src: ChinguittyLogo,
		title: 'Chinguitty Aluminuim logo reversed',
	},
]
