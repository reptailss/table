import {useContext} from "react";
import {ActionsContextProviderContextValue, RowFieldProviderContextValue} from "@client/context";
import {IField} from "@fields/interfaces/field";

export function useRowField<Row>(): IField<Row> {
	return useContext(RowFieldProviderContextValue)
}