import {SxStyles} from '@sx'

export default {
	root: {
		flex: 1,
	},
	btn:{
		textTransform: 'initial',
		width:{
			xs:'100%',
			lg:'auto'
		},
		fontSize:'12px'
	}
} as const satisfies SxStyles