import {useContext} from "react";
import {PerPageOptionsContextValue} from "@client/context";

export function usePerPageOptions(): number[] {
	return useContext(PerPageOptionsContextValue)
}