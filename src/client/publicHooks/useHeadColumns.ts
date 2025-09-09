import {useContext} from "react";
import {HeadColumnsContextValue} from "@client/context";
import {IHeadColumn} from "@columns/interfaces/headColumn";

export function useHeadColumns<Row>(): IHeadColumn<Row>[] {
	return useContext(HeadColumnsContextValue)
}