import {useContext} from "react";
import {FilteredRowsContextValue} from "@client/context";

export function useFilteredRows<Row>(): Row[] {
	return useContext(FilteredRowsContextValue)
}