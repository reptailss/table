import {useContext} from "react";
import {TargetRowsTemplateContextSetter} from "@client/context";
import {ITemplateRow} from "@client/templates/types/templateRow";

export function useSetTargetRowsTemplate<Row>(): (templateRow: ITemplateRow<Row> | null) => void {
	return useContext(TargetRowsTemplateContextSetter)
}