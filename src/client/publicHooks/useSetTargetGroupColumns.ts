import {useContext} from "react";
import {SetTargetGroupColumnsContextSetter} from "@client/context";
import {IGroupColumn} from "@columns/interfaces/groupColumn";

export function useSetTargetGroupColumns<Row>(): (groupColumns: IGroupColumn<Row>[]) => void {
	return useContext(SetTargetGroupColumnsContextSetter)
}