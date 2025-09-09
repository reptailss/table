import {useContext} from "react";
import {TargetRowTemplateContextValue} from "@client/context";
import {ITemplateRow} from "@client/templates/types/templateRow";

export function useTargetRowTemplate<Row>(): ITemplateRow<Row> | null {
	return useContext(TargetRowTemplateContextValue)
}