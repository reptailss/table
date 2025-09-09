import {ReactNode} from 'react'


export type RowsMaxValuesRenderView = (props: {
	values: Record<string, number>
	hasEmptyCell: boolean
}) => ReactNode