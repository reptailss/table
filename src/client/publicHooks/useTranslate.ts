import {useContext} from "react";
import {TranslateProviderContextValue} from "@client/context";

export function useTranslate(): (key: string) => string {
	return useContext(TranslateProviderContextValue)
}