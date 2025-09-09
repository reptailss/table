import {useCallback, useContext} from "react";
import {DocsCountsContextValueSetter, DocsProviderContextValue} from "@client/context";
import {useShowError} from "@client/publicHooks/useShowError";
import {useTableContext} from "@client/publicHooks/useTableContext";
import {useTableKey} from "@client/publicHooks/useTableKey";
import {useAppContext} from "@client/publicHooks/useAppContext";

export function useSetDocsCounts():()=>Promise<{
	error:boolean
}> {
	const docsProvider = useContext(DocsProviderContextValue)
	const setDocsCounts = useContext(DocsCountsContextValueSetter)
	const showError = useShowError()
	const tableContext = useTableContext()
	const tableKey = useTableKey()
	const appContext = useAppContext()
	
	return useCallback(async () => {
		if (!docsProvider) {
			showError('Not found provider')
			return {
				error: true,
			}
		}
		
		try {
			const res = await docsProvider.getDocsCounts({
				appContext,
				tableContext,
				tableKey,
			})
			setDocsCounts(res)
			return {
				error: false,
			}
		} catch (error) {
			console.error(error)
			showError(error)
			setDocsCounts({})
			return {
				error: true,
			}
		}
	}, [
		appContext,
		tableContext,
		tableKey,
	])
}