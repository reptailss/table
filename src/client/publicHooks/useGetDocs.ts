import {useCallback, useContext, useState} from "react";
import {DocsProviderContextValue} from "@client/context";
import {useShowError} from "@client/publicHooks/useShowError";
import {useTableKey} from "@client/publicHooks/useTableKey";
import {useAppContext} from "@client/publicHooks/useAppContext";
import {useTableContext} from "@client/publicHooks/useTableContext";

export function useGetDocs<Doc>(): {
	isLoading: boolean
	docs: Doc[]
	getDocs: (key: string | null) => Promise<{
		error:boolean
		docs:Doc[]
	}>
} {
	const [docs, setDocs] = useState<Doc[]>([])
	const [isLoading, setIsLoading] = useState<boolean>(false)
	
	const showError = useShowError()
	const docsProvider = useContext(DocsProviderContextValue)
	const tableKey = useTableKey()
	const appContext = useAppContext()
	const tableContext = useTableContext()
	
	const getDocs = useCallback(async (key: string | null) => {
		if (!docsProvider) {
			showError('Not found docs provider')
			return {
				error: true,
				docs:[]
			}
		}
		try {
			setIsLoading(true)
			const res = await docsProvider.getDocs({
				tableKey,
				appContext,
				tableContext,
				key
				
			})
			
			setIsLoading(false)
			setDocs(res)
			return {
				error: false,
				docs:res
			}
		} catch (error) {
			console.error(error)
			showError(error)
			setDocs([])
			setIsLoading(false)
			return {
				error: true,
				docs:[]
			}
		}
	}, [
		tableKey,
		appContext,
		tableContext,
	])
	
	return {
		getDocs,
		isLoading,
		docs,
	}
}