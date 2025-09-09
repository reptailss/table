import {useContext} from "react";
import {SetPageContextSetter} from "@client/context";

export function useSetPage(): (page: number) => void {
	return useContext(SetPageContextSetter)
}