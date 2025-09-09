import {useContext} from "react";
import {TableKeyContextProviderContextValue} from "@client/context";

export function useTableKey(): string {
	return useContext(TableKeyContextProviderContextValue)
}