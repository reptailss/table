import {ReactNode} from 'react'


export type RowsAverageValuesRenderView = (props: {
	values: Record<string, number>
	hasEmptyCell: boolean
}) => ReactNode