import {useContext} from "react";
import {GroupRowsContextValue} from "@client/context";
import {IGroupRow} from "@groupsManager/interfaces/groupRow";

export function useGroupRows<Row>(): IGroupRow<Row>[] {
	return useContext(GroupRowsContextValue)
}