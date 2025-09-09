import {useCallback, useState} from "react";
import {useTableKey} from "@client/publicHooks/useTableKey";
import {useAppContext} from "@client/publicHooks/useAppContext";
import {useTableContext} from "@client/publicHooks/useTableContext";
import {useTemplatesProvider} from "@client/templates/hooks/useTemplatesProvider";
import {useShowError} from "@client/publicHooks/useShowError";

export function useDeleteExportTemplate<ExportTemplate>(): {
	deleteExportTemplate: (exportedTemplate: ExportTemplate) => Promise<{
		error: boolean
	}>
	isPending: boolean
} {
	const [isPending, setIsPending] = useState(false)
	
	const tableKey = useTableKey()
	const appContext = useAppContext()
	const tableContext = useTableContext()
	const templateProvider = useTemplatesProvider()
	const showError = useShowError()
	const deleteExportTemplate = useCallback(async (exportedTemplate: ExportTemplate) => {
		const exportProvider = templateProvider.exportProvider
		if (!exportProvider) {
			showError('Not found provider')
			return {
				error: true,
			}
		}
		try {
			setIsPending(true)
			await exportProvider.deleteExportedTemplate({
				tableContext,
				tableKey,
				exportedTemplate,
				appContext,
			})
			setIsPending(false)
			return {
				error: false,
			}
		} catch (error) {
			showError(error)
			console.error(error)
			setIsPending(false)
			return {
				error: true,
			}
		}
	}, [tableContext, tableKey])
	
	return {
		isPending,
		deleteExportTemplate,
	}
}