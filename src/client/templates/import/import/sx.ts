import {SxStyles} from '@sx'

export default {
	modal: {
		overflowY: 'auto',
		display: 'flex',
		borderRadius:'4px',
		maxHeight:'95vh',
		margin:'0 auto',
		alignItems:'center',
		backgroundColor:'#fff',
		maxWidth:{
			lg:'94vw'
		},
		minWidth:'240px'
	},
	modalInner:{
		display: "flex",
		alignItems: "center",
		justifyContent: "center",
	}
} as const satisfies SxStyles