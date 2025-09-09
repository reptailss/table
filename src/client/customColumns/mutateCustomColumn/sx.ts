import {SxStyles} from '@sx'

export default {
	modal: {

		display: 'flex',
		borderRadius:'4px',
	
		margin:'0 auto',
		alignItems:'center',
		maxWidth:'800px',
	
	},
	modalInner:{
		display: "flex",
		alignItems: "center",
		justifyContent: "center",
	},
	root:{
		padding:'30px 15px',
		width:'100%',
		display:'flex',
		flexDirection:'column',
		gap:'15px',
		minWidth:{
			lg:'500px',
		},
		maxHeight:'96vh',
		overflowY:'auto'
	}
} as const satisfies SxStyles