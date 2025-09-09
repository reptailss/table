import {useCallback, useContext} from "react";
import {EditCustomColumnStaticValueStateContextValue} from "@client/context";

export function useOpenModalEditStaticValue() {
	const editCustomStaticState = useContext(EditCustomColumnStaticValueStateContextValue)
	return useCallback((rowKey: string | number, columnKey: string) => {
		editCustomStaticState.setState({
			openModal: true,
			rowKey,
			columnKey,
		})
	}, [])
}