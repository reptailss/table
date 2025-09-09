import {useContext} from "react";
import {PerPageContextValue} from "@client/context";

export function usePerPage():number {
	return useContext(PerPageContextValue)
}