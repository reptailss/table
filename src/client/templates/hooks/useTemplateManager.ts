import {useContext} from "react";
import {TemplateManagerProviderContextValue} from "@client/context";
import {ITemplateManager} from "@templates/interfaces/templatesManager";

export function useTemplateManager<Row, TableContext, AppContext>(): ITemplateManager<Row, TableContext, AppContext> {
	return useContext(TemplateManagerProviderContextValue) as ITemplateManager<Row, TableContext, AppContext>
}