import {useContext} from "react";
import {GetRowKeyCbContextValue} from "@client/context";

export function useGetRowKeyCb<Row>(): (row: Row) => string | number {
	return useContext(GetRowKeyCbContextValue)
}