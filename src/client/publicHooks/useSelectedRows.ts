import {useContext} from "react";
import {SelectedRowsContextValue} from "@client/context";


export function useSelectedRows<Row>(): {
	isSelectRow: (row: Row) => boolean
	selectRow: (row: Row) => void
	unselectRow: (row: Row) => void
	selectAllRows: () => void
	deselectAllRows: () => void
} {
	return useContext(SelectedRowsContextValue)
}