import {ReactNode} from "react";


export type RowCellSelectedRowRenderView<Row> = (props: {
	row: Row
	rowIndex: number
}) => ReactNode;


export type HeadCellSelectedRowRenderView = () => ReactNode;


export type OperationCellSelectedRowRenderView = (props: {
	operationType: string
}) => ReactNode

