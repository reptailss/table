import {useContext} from "react";
import {CustomRowColumnsContextValue} from "@client/context";
import {IRowColumn} from "@columns/interfaces/rowColumn";

export function useRowCustomColumns<Row>(): IRowColumn<Row, unknown>[] {
	return useContext(CustomRowColumnsContextValue)
}