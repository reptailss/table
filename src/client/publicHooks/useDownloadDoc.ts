import {useCallback, useContext, useState} from "react";
import {DocsProviderContextValue} from "@client/context";
import {useShowError} from "@client/publicHooks/useShowError";
import {useTableKey} from "@client/publicHooks/useTableKey";
import {useAppContext} from "@client/publicHooks/useAppContext";
import {useTableContext} from "@client/publicHooks/useTableContext";

export function useDownloadDoc<Doc>(): {
	isPending: boolean
	downloadDoc: (doc: Doc) => Promise<{
		error: boolean
	}>
} {
	const [isPending, setIsPending] = useState<boolean>(false)
	
	const showError = useShowError()
	const docsProvider = useContext(DocsProviderContextValue)
	const tableKey = useTableKey()
	const appContext = useAppContext()
	const tableContext = useTableContext()
	
	const downloadDoc = useCallback(async (doc: Doc) => {
		if (!docsProvider) {
			showError('Not found docs provider')
			return {
				error: true,
			}
		}
		try {
			setIsPending(true)
			await docsProvider.downloadDoc({
				tableKey,
				appContext,
				tableContext,
				doc,
			})
			
			setIsPending(false)
			return {
				error: false,
			}
		} catch (error) {
			console.error(error)
			showError(error)
			setIsPending(false)
			return {
				error: true,
			}
		}
	}, [
		tableKey,
		appContext,
		tableContext,
	])
	
	return {
		isPending,
		downloadDoc,
	}
}