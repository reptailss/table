import {useContext} from "react";
import {TargetRowTemplateContextSetter} from "@client/context";
import {ITemplateRow} from "@client/templates/types/templateRow";

export function useSetTargetRowTemplate<Row>(): (templateRow: ITemplateRow<Row> | null) => void {
	return useContext(TargetRowTemplateContextSetter)
}