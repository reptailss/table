import {useContext} from "react";
import {DocsProviderContextValue} from "@client/context";

export function useDocTypes(): string[] {
	return useContext(DocsProviderContextValue)?.docTypes || []
}