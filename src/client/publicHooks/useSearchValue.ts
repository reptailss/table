import {useContext} from "react";
import {SearchValueContextValue} from "@client/context";

export function useSearchValue():string {
	return useContext(SearchValueContextValue)
}