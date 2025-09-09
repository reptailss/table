import {useContext} from "react";
import {RowsActionColumnsContextValue} from "@client/context";
import {IRowActionColumn} from "@columns/interfaces/rowActionColumn";

export function useRowsActionColumns<Row, ActionsContext, TableContext, AppContext>(): IRowActionColumn<Row, ActionsContext, TableContext, AppContext>[] {
	return useContext(RowsActionColumnsContextValue)
}