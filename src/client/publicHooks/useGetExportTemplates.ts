import {useCallback, useState} from "react";
import {useTemplatesProvider} from "@client/templates/hooks/useTemplatesProvider";
import {useTableKey} from "@client/publicHooks/useTableKey";
import {useAppContext} from "@client/publicHooks/useAppContext";
import {useTableContext} from "@client/publicHooks/useTableContext";
import {useShowError} from "@client/publicHooks/useShowError";

export function useGetExportTemplates<ExportTemplate>(): {
	getExportTemplates: () => Promise<{
		exportTemplates: ExportTemplate[]
		error: boolean
	}>
	exportTemplates: ExportTemplate[]
	isLoading: boolean
} {
	const [isLoading, setIsLoading] = useState(false)
	const [exportTemplates, setExportTemplates] = useState<ExportTemplate[]>([])
	
	const templateProvider = useTemplatesProvider()
	const tableKey = useTableKey()
	const appContext = useAppContext()
	const tableContext = useTableContext()
	const showError = useShowError()
	
	const getExportTemplates = useCallback(async () => {
		const exportProvider = templateProvider?.exportProvider
		if (!exportProvider) {
			showError('Not found provider')
			return {
				exportTemplates: [],
				error: true
			}
		}
		try {
			setIsLoading(true)
			const res = await exportProvider.getExportedTemplates({
				tableContext,
				tableKey,
				appContext,
			})
			setExportTemplates(res)
			setIsLoading(false)
			return {
				exportTemplates: res,
				error: false
			}
		} catch (error) {
			showError(error)
			console.error(error)
			setExportTemplates([])
			setIsLoading(false)
			return {
				exportTemplates: [],
				error: true
			}
		}
	}, [tableContext, tableKey, appContext, templateProvider])
	
	return {
		exportTemplates,
		isLoading,
		getExportTemplates,
	}
}