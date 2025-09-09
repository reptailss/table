import {useContext} from "react";
import {TableContextProviderContextValue} from "@client/context";

export function useTableContext<TableContext>(): TableContext {
	return useContext(TableContextProviderContextValue)
}