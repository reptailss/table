import {ReactNode} from 'react'
import {IRowColumn} from "@columns/interfaces/rowColumn";
import {IActionRowButton, IRowActionColumn} from "@columns/interfaces/rowActionColumn";


export type RowCellRenderView<
	Row,
> = (props: {
	row: Row
	rowIndex: number
	rowColumn: IRowColumn<Row, any>
	rowColumnIndex: number
}) => ReactNode


export type RowCustomCellRenderView<
	Row,
> = (props: {
	row: Row
	rowIndex: number
	rowColumn: IRowColumn<Row, any>
	rowColumnIndex: number
}) => ReactNode

export type ActionRowCellRenderView<Row, ActionsContext, TableContext, AppContext> = (props: {
	row: Row
	rowIndex: number
	rowActionColumn: IRowActionColumn<Row, ActionsContext, TableContext, AppContext>
	rowActionColumnIndex: number
}) => ReactNode

export type ActionRowButtonsCellRenderView<Row, ActionsContext, TableContext, AppContext> = (props: {
	row: Row
	rowIndex: number
	rowActionColumnIndex: number
	actionButtons: IActionRowButton<Row, ActionsContext, TableContext, AppContext>[]
}) => ReactNode

export type ActionRowButtonCellScreenRenderView<Row, ActionsContext, TableContext, AppContext> = (props: {
	row: Row
	rowIndex: number
	rowActionColumnIndex: number
	actionButton: IActionRowButton<Row, ActionsContext, TableContext, AppContext>
}) => ReactNode