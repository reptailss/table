import {useCallback, useState} from "react";
import {useTemplatesProvider} from "@client/templates/hooks/useTemplatesProvider";
import {useTableKey} from "@client/publicHooks/useTableKey";
import {useAppContext} from "@client/publicHooks/useAppContext";
import {useTableContext} from "@client/publicHooks/useTableContext";
import {useShowError} from "@client/publicHooks/useShowError";

export function useImportTemplate<ExportedTemplate, ImportTarget>(): {
	importTemplate: (props: {
		exportedTemplate: ExportedTemplate
		importTarget: ImportTarget
	}) => Promise<{
		error: boolean
	}>
	isPending: boolean
} {
	const [isPending, setIsPending] = useState(false)
	
	const templateProvider = useTemplatesProvider()
	const tableKey = useTableKey()
	const appContext = useAppContext()
	const tableContext = useTableContext()
	const showError = useShowError()
	
	
	const importTemplate = useCallback(async ({
												  importTarget,
												  exportedTemplate,
											  }: {
		exportedTemplate: ExportedTemplate
		importTarget: ImportTarget
	}) => {
		const importProvider = templateProvider.importProvider
		if (!importProvider) {
			showError('Not found provider')
			return {
				error: true
			}
		}
		try {
			setIsPending(true)
			await importProvider.import({
				tableContext,
				tableKey,
				appContext,
				importTarget,
				exportedTemplate,
			})
			setIsPending(false)
			
			return {
				error: false
			}
		} catch (error) {
			console.error(error)
			showError(error)
			setIsPending(false)
			return {
				error: true
			}
		}
	}, [tableContext, tableKey])
	
	
	return {
		isPending,
		importTemplate,
	}
}