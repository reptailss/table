import {useContext} from "react";
import {GetAllTemplatesRowsContextValue} from "@client/context";
import {ITemplateRow} from "@client/templates/types/templateRow";

export function useSetTemplates<Row>(): () => Promise<ITemplateRow<Row>[]> {
	return useContext(GetAllTemplatesRowsContextValue)
}