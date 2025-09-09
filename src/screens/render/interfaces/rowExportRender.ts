import {ReactNode} from 'react'


export type RowExportBtnRenderView<
	Row,
> = (props: {
	row: Row
	rowIndex: number
}) => ReactNode
