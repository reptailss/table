import {useContext} from "react";
import {IsLoadingTableContextValue} from "@client/context";

export function useIsLoadingTable(): boolean {
	return useContext(IsLoadingTableContextValue)
}