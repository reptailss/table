import {SxStyles} from '@sx'

export default {
	modal: {

		display: 'flex',
		borderRadius:'4px',
	
		margin:'0 auto',
		alignItems:'center',
		maxWidth:{
			lg:'94vw'
		},
	},
	modalInner:{
		display: "flex",
		alignItems: "center",
		justifyContent: "center",
	}
} as const satisfies SxStyles