import {useContext} from "react";
import {TargetGroupColumnsContextValue} from "@client/context";
import {IGroupColumn} from "@columns/interfaces/groupColumn";

export function useTargetGroupColumns<Row>(): IGroupColumn<Row>[] {
	return useContext(TargetGroupColumnsContextValue)
}