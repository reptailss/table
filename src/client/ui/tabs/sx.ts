import {SxStyles} from '@sx'

export default {
    tabHeader: {
        textTransform: 'initial',
    },
    inner: {
        overflowX: 'hidden',
    },
    wrap: {
        '& .MuiTabs-flexContainer': {
            overflowX: 'auto',
            maxWidth: '100%',
        },
    },
} as const satisfies SxStyles