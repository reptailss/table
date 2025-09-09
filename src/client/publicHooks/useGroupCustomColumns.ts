import {useContext} from "react";
import {CustomGroupColumnsContextValue} from "@client/context";
import {IGroupColumn} from "@columns/interfaces/groupColumn";

export function useGroupCustomColumns<Row>(): IGroupColumn<Row>[] {
	return useContext(CustomGroupColumnsContextValue)
}