import {useContext} from "react";
import {DocsCountsContextValue} from "@client/context";

export function useDocCount(): (rowKey: string | number) => number | null {
	return useContext(DocsCountsContextValue)
}