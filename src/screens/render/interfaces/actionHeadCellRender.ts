import {ReactNode} from 'react'
import {IField} from '@fields/interfaces/field'
import {IRowActionColumn} from "@columns/interfaces/rowActionColumn";


export type ActionHeadCellRenderView<Row,ActionsContext, TableContext,AppContext> = (props: {
	rowActionColumn: IRowActionColumn<Row,ActionsContext, TableContext,AppContext>
	rowActionColumnIndex: number
}) => ReactNode