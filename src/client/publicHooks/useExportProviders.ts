import {useContext} from "react";
import {ExportProvidersContextValue} from "@client/context";
import {IExportProvider} from "@exports/interfaces/exportProvider";

export function useExportProviders<Template, TableContext, AppContext>(): IExportProvider<Template, TableContext, AppContext>[] {
	return useContext(ExportProvidersContextValue)
}