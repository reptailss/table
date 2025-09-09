import {ReactNode} from 'react'


export type RowsMinValuesRenderView = (props: {
	values: Record<string, number>
	hasEmptyCell: boolean
}) => ReactNode