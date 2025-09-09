import {ReactNode} from 'react'
import {IRowColumn} from "@columns/interfaces/rowColumn";
import {IActionRowButton, IRowActionColumn} from "@columns/interfaces/rowActionColumn";


export type RowCellEditStaticValueRenderView<
	Row,
> = (props: {
	row: Row
	rowIndex: number
	rowColumn: IRowColumn<Row, any>
	rowColumnIndex: number
}) => ReactNode
