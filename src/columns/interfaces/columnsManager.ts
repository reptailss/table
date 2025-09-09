import {IRowColumn} from "@columns/interfaces/rowColumn";
import {IHeadColumn} from "@columns/interfaces/headColumn";
import {IGroupColumn} from "@columns/interfaces/groupColumn";
import {RowActionColumn} from "@columns/RowActionColumn";


export interface IColumnsManager<Row,ActionsContext, TableContext,AppContext> {
	
	rowsColumns: IRowColumn<Row,any>[]
	headColumns: IHeadColumn<Row>[]
	groupColumns: IGroupColumn<Row>[]
	rowActionColumns: RowActionColumn<Row,ActionsContext, TableContext,AppContext>[]
	
	setRowsColumns(rowsColumns: IRowColumn<Row,any>[]): this
	
	setHeadColumns(headColumns: IHeadColumn<Row>[]): this
	
	setGroupColumns(groupColumns: IGroupColumn<Row>[]): this
	
	setRowActionColumns(rowActionColumns: RowActionColumn<Row,ActionsContext, TableContext,AppContext>[]): this
	
}

