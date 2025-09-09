import {ReactNode} from 'react'


export type RowRenderView<Row> = (props: {
	row: Row
	rowIndex: number
}) => ReactNode

