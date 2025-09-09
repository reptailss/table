import {useContext} from "react";
import {HeadCustomRowColumnsContextValue} from "@client/context";
import {IHeadColumn} from "@columns/interfaces/headColumn";

export function useHeadCustomColumns<Row>(): IHeadColumn<Row>[] {
	return useContext(HeadCustomRowColumnsContextValue)
}