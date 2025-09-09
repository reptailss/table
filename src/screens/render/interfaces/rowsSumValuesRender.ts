import {ReactNode} from 'react'


export type RowsSumValuesRenderView = (props: {
	values: Record<string, number>
	hasEmptyCell: boolean
}) => ReactNode