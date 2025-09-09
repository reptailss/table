import {useContext} from "react";
import {RowColumnsContextValue} from "@client/context";
import {IRowColumn} from "@columns/interfaces/rowColumn";

export function useRowColumns<Row>(): IRowColumn<Row, unknown>[] {
	return useContext(RowColumnsContextValue)
}