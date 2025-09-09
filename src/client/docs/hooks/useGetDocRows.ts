import {useCallback, useContext, useState} from "react";
import {DocRow} from "@client/docs/types";
import {DocsProviderContextValue} from "@client/context";
import {useShowError} from "@client/publicHooks/useShowError";
import {useTableKey} from "@client/publicHooks/useTableKey";
import {useAppContext} from "@client/publicHooks/useAppContext";
import {useTableContext} from "@client/publicHooks/useTableContext";

export function useGetDocRows(): {
	isLoading: boolean
	docRows: DocRow<any>[]
	getDocRows: (key: string | null) => Promise<void>
} {
	const [docRows, setDocRows] = useState<DocRow<any>[]>([])
	const [isLoading, setIsLoading] = useState<boolean>(false)
	
	const showError = useShowError()
	const docsProvider = useContext(DocsProviderContextValue)
	const tableKey = useTableKey()
	const appContext = useAppContext()
	const tableContext = useTableContext()
	
	const getDocRows = useCallback(async (key: string | null) => {
		if (!docsProvider) {
			return
		}
		try {
			setIsLoading(true)
			const res = await docsProvider.getDocs({
				tableKey,
				appContext,
				tableContext,
				key
				
			})
			
			const rows: DocRow<any>[] = res.map((doc) => {
				return {
					doc,
					name: docsProvider.getNameFromDoc({
						doc,
						tableKey,
						tableContext,
						appContext,
					}),
					filePath: docsProvider.getFilePathFromDoc({
						doc,
						tableKey,
						tableContext,
						appContext,
					}),
					dateAdd:docsProvider.getDateAddFromDoc({
						doc,
						tableKey,
						tableContext,
						appContext,
					})
				}
			})
			setIsLoading(false)
			setDocRows(rows)
		} catch (error) {
			console.error(error)
			showError(error)
			setDocRows([])
			setIsLoading(false)
		}
	}, [
		tableKey,
		appContext,
		tableContext,
	])
	
	return {
		getDocRows,
		isLoading,
		docRows,
	}
}