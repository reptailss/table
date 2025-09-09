import {useContext} from "react";
import {SetPerPageContextSetter} from "@client/context";

export function useSetPerPage(): (perPage: number) => void {
	return useContext(SetPerPageContextSetter)
}