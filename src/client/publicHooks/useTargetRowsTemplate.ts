import {useContext} from "react";
import {TargetRowsTemplateContextValue} from "@client/context";
import {ITemplateRow} from "@client/templates/types/templateRow";

export function useTargetRowsTemplate<Row>(): ITemplateRow<Row> | null {
	return useContext(TargetRowsTemplateContextValue)
}