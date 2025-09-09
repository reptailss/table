import {SxStyles} from '@sx'

export default {
	root:{
		padding:'20px 15px'
	},
	notFound: {
		padding:'2rem'
	},
	list:{
		padding:'2rem 0'
	},
	btn:{
		alignSelf:'flex-start',
		
	},
	modal: {
		overflowY: 'auto',
		display: 'flex',
		borderRadius:'4px',
		maxHeight:'95vh',
		margin:'0 auto',
		alignItems:'center',
		maxWidth:{
			lg:'94vw'
		}
	},
	modalInner:{
		display: "flex",
		alignItems: "center",
		justifyContent: "center",
	}
} as const satisfies SxStyles