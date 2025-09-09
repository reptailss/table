import {IRowColumn} from "@columns/interfaces/rowColumn";
import {IHeadColumn} from "@columns/interfaces/headColumn";
import {IGroupColumn} from "@columns/interfaces/groupColumn";
import {RowActionColumn} from "@columns/RowActionColumn";

export interface ITranslationsProvider<Row, ActionsContext, TableContext, AppContext> {
	
	translate(key: string): string
	
	init(props: {
		rowsColumns: IRowColumn<Row, unknown>[]
		headColumns: IHeadColumn<Row>[]
		groupColumns: IGroupColumn<Row>[]
		rowActionColumns: RowActionColumn<Row, ActionsContext, TableContext, AppContext>[]
	}): Promise<void>
}