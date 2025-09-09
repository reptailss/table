import {SxStyles} from '@sx'

export default {
	modal: {
		overflowY: 'auto',
		display: 'flex',
		backgroundColor: 'rgb(255, 255, 255)',
		borderRadius:'4px',
		maxHeight:'95vh',
	
		flex:1,
		maxWidth:{
			lg:'400px'
		}
	},
	modalInner:{
		display: "flex",
		alignItems: "center",
		justifyContent: "center",
	}
} as const satisfies SxStyles