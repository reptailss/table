import {useCallback, useState} from "react";
import {useTemplatesProvider} from "@client/templates/hooks/useTemplatesProvider";
import {useTableKey} from "@client/publicHooks/useTableKey";
import {useAppContext} from "@client/publicHooks/useAppContext";
import {useTableContext} from "@client/publicHooks/useTableContext";
import {useShowError} from "@client/publicHooks/useShowError";

export function useGetExportedTemplates<ExportedTemplate>(): {
	getExportedTemplates: () => Promise<{
		exportedTemplates: ExportedTemplate[]
		error: boolean
	}>
	exportedTemplates: ExportedTemplate[]
	isLoading: boolean
} {
	const [isLoading, setIsLoading] = useState(false)
	const [exportedTemplates, setExportedTemplates] = useState<ExportedTemplate[]>([])
	
	const showError = useShowError()
	const templateProvider = useTemplatesProvider()
	const tableKey = useTableKey()
	const appContext = useAppContext()
	const tableContext = useTableContext()
	
	
	const getExportedTemplates = useCallback(async () => {
		const importProvider = templateProvider?.importProvider
		if (!importProvider) {
			showError('Not found provider')
			return {
				error: true,
				exportedTemplates: []
			}
		}
		try {
			setIsLoading(true)
			const res = await importProvider.getExportedTemplates({
				tableContext,
				tableKey,
				appContext,
			})
			setExportedTemplates(res)
			setIsLoading(false)
			return {
				error: true,
				exportedTemplates: res
			}
		} catch (error) {
			showError(error)
			console.error(error)
			setExportedTemplates([])
			setIsLoading(false)
			return {
				error: true,
				exportedTemplates: []
			}
		}
	}, [tableContext, tableKey, appContext, templateProvider])
	
	return {
		exportedTemplates,
		isLoading,
		getExportedTemplates,
	}
}