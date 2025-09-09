import {useContext} from "react";
import {SetIsLoadingTableContextSetter} from "@client/context";

export function useSetIsLoadingTable(): (isLoading: boolean) => void {
	return useContext(SetIsLoadingTableContextSetter)
}