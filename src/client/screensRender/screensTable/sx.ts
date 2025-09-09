import {SxStyles} from '@sx'

export default {
	root: {
		flex: 1,
		height: '100%',
		overflow: 'hidden',
		display: 'flex',
		flexDirection: 'column',
		'.lightMode &': {
			backgroundColor: 'rgb(230, 230, 230)',
			'.singleModePanel &': {
				backgroundColor: 'transparent',
				height: 'auto',
			},
			'.singleModePanel.fullScreenModePanel &': {
				backgroundColor: 'rgb(230, 230, 230)',
			},
		},
		
		'& .customTabsInner': {
			height: '100%',
			display: 'flex',
			flexDirection: 'column',
			flex: 1,
		},
		'& .customTabPanel': {
			height: '100%',
			display: 'flex',
			flexDirection: 'column',
			flex: 1,
		},
		'& .MuiTabs-scroller': {
			paddingRight: {
				lg: '73px'
			}
		},
	},
	toggleShow: {
		position: 'absolute',
		right: '35px',
		top: '5px',
		zIndex: 555
	}
} as const satisfies SxStyles