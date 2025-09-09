import {useContext} from "react";
import {TemplatesProviderContextContextValue} from "@client/context";
import {ITemplatesProvider} from "@templates/interfaces/templatesProvider";

export function useTemplatesProvider<Template, TableContext, AppContext>(): ITemplatesProvider<Template, TableContext, AppContext> {
	return useContext(TemplatesProviderContextContextValue) as ITemplatesProvider<Template, TableContext, AppContext>
}