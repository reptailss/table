import {SxStyles} from '@sx'

export default {
    root: {
        padding: '5px 10px',
        height:'100%',
        flex:1,
        display: 'flex',
        flexDirection: 'column',
    },
    container: {
        display: 'flex',
        flexDirection: 'root',
        width: '100%',
        height: '100%',
        gap: '16px',
        overflow: 'hidden',
        padding:'5px 0 ',
        flex:1
    },
    sidebar: {
        padding: '10px',
        borderRadius: '8px',
        boxShadow: 'rgba(0, 0, 0, 0.15) 0px 0px 8px 0px',
        minWidth: '200px',
        flexShrink: 0,
        overflowY: 'auto',
        maxWidth:'270px',
        maxHeight: {
            lg:'calc(100vh - 127px)'
        },
        '.singleModePanel &':{
            maxHeight: {
                lg:'calc(100vh - 200px)'
            },
        },
        '.fullScreenModePanel.singleModePanel  &':{
            maxHeight: {
                lg:"calc(100vh - 140px)"
            },
        }
    },
    content: {
        flex: 1,
        minWidth: '200px',
        flexShrink: 0,
        overflowY: 'auto',
        
    },
    mobilePaper: {
        padding: '5px',
        boxShadow: 'rgba(0, 0, 0, 0.15) 0px 0px 8px 0px',
        borderRadius: '8px',
    },
    inner: {paddingRight: '5px', paddingTop: '15px'},
    rootMobile: {gap: 2, display: 'flex', flexDirection: 'column'}
} as const satisfies SxStyles