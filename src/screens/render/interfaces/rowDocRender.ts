import {ReactNode} from 'react'


export type RowDocsBtnRenderView<
	Row,
> = (props: {
	row: Row
	rowIndex: number
}) => ReactNode
