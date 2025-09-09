import {ITable} from "../../../table/interfaces";
import {BmsTableAppContext} from "./appContext";
import {BmsTableTemplate} from "./templates";

export interface IBmsTable<Row, ActionsContext, TableContext> extends ITable<
	Row,
	TableContext,
	ActionsContext,
	BmsTableAppContext,
	BmsTableTemplate
> {
}