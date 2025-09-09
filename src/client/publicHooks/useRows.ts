import {useContext} from "react";
import {AllRowsContextValue} from "@client/context";

export function useRows<Row>(): Row[] {
	return useContext(AllRowsContextValue)
}