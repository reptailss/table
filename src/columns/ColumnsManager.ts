import {IColumnsManager} from '@columns/interfaces/columnsManager'
import {IHeadColumn} from "@columns/interfaces/headColumn";
import {IRowColumn} from "@columns/interfaces/rowColumn";
import {IGroupColumn} from "@columns/interfaces/groupColumn";
import {RowActionColumn} from "@columns/RowActionColumn";

export class ColumnsManager<Row, ActionsContext, TableContext,AppContext> implements IColumnsManager<Row, ActionsContext, TableContext,AppContext> {
	public rowsColumns: IRowColumn<Row, any>[] = []
	public headColumns: IHeadColumn<Row>[] = []
	public groupColumns: IGroupColumn<Row>[] = []
	public rowActionColumns: RowActionColumn<Row, ActionsContext, TableContext,AppContext>[] = []
	
	public setRowsColumns(rowsColumns: IRowColumn<Row, any>[]): this & IColumnsManager<Row, ActionsContext, TableContext,AppContext> {
		this.rowsColumns = rowsColumns
		return this
	}
	
	public setHeadColumns(headColumns: IHeadColumn<Row>[]): this {
		this.headColumns = headColumns
		return this
	}
	
	public setGroupColumns(groupColumns: IGroupColumn<Row>[]): this {
		this.groupColumns = groupColumns
		return this
	}
	
	public setRowActionColumns(rowActionColumns: RowActionColumn<Row, ActionsContext, TableContext,AppContext>[]): this {
		this.rowActionColumns = rowActionColumns
		return this
	}
	
	
}