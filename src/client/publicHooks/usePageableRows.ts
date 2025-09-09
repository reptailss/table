import {useContext} from "react";
import {PageableRowsContextValue} from "@client/context";

export function usePageableRows<Row>(): {
	pageableRows: Row[]
	totalPage: number
} {
	return useContext(PageableRowsContextValue)
}