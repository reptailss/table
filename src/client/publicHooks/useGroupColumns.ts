import {useContext} from "react";
import {AllRowsContextValue, GroupColumnsContextValue, PageContextValue} from "@client/context";
import {IGroupColumn} from "@columns/interfaces/groupColumn";

export function useGroupColumns<Row>():IGroupColumn<Row>[] {
	return useContext(GroupColumnsContextValue)
}