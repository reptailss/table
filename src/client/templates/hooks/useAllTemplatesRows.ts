import {useContext} from "react";
import {AllTemplatesRowsContextValue} from "@client/context";
import {ITemplateRow} from "@client/templates/types/templateRow";

export function useAllTemplatesRows<Row>(): ITemplateRow<Row>[] {
	return useContext(AllTemplatesRowsContextValue)
}