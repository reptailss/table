import {ReactNode} from 'react'

export const TabPanel = (props: {
    children: ReactNode,
    value: number,
    index: number
}) => {
    
    
    if (props.value !== props.index) {
        return null
    }
    
    return (
        props.children
    )
}
