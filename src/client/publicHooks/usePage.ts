import {useContext} from "react";
import {AllRowsContextValue, PageContextValue} from "@client/context";

export function usePage():number {
	return useContext(PageContextValue)
}