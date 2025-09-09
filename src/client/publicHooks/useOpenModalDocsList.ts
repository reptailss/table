import {useCallback, useContext} from "react";
import {DocsListStateContextValue} from "@client/context";

export function useOpenModalDocsList() {
	const docsListState = useContext(DocsListStateContextValue)
	return useCallback((key: string | null) => {
		docsListState.setState({
			openModal: true,
			key
		})
	}, [])
}