import {useContext} from "react";
import {SetSearchValueContextSetter} from "@client/context";

export function useSetSearchValue(): (searchValue: string) => void {
	return useContext(SetSearchValueContextSetter)
}