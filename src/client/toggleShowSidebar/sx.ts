import {SxStyles} from '@sx'

export default {
	root: {
		position: 'absolute',
		right: '35px',
		top: '5px',
		zIndex: 555,
		display: {
			xs: 'none',
			lg:'block'
		}
	},
} as const satisfies SxStyles