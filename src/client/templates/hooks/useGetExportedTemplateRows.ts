import {useCallback, useState} from "react";
import {IExportedTemplateRow} from "@client/templates/types/templateRow";
import {useTemplatesProvider} from "@client/templates/hooks/useTemplatesProvider";
import {useTableKey} from "@client/publicHooks/useTableKey";
import {useAppContext} from "@client/publicHooks/useAppContext";
import {useTableContext} from "@client/publicHooks/useTableContext";
import {useShowError} from "@client/publicHooks/useShowError";

export function useGetExportedTemplateRows(): {
	getExportedTemplates: () => Promise<void>
	exportedTemplateRows: IExportedTemplateRow<any>[]
	isLoading: boolean
} {
	const [isLoading, setIsLoading] = useState(false)
	const [exportedTemplateRows, setExportedTemplateRows] = useState<IExportedTemplateRow<any>[]>([])
	const showError = useShowError()
	const templateProvider = useTemplatesProvider()
	const tableKey = useTableKey()
	const appContext = useAppContext()
	const tableContext = useTableContext()
	
	
	const getExportedTemplates = useCallback(async () => {
		const importProvider = templateProvider?.importProvider
		if (!importProvider) {
			return
		}
		try {
			setIsLoading(true)
			const res = await importProvider.getExportedTemplates({
				tableContext,
				tableKey,
				appContext,
			})
			const exportedTemplateRows: IExportedTemplateRow<any>[] = res.map((exportedTemplate) => {
				return {
					exportedTemplate,
					name: importProvider.getNameFromExportedTemplate({
						exportedTemplate,
						tableKey,
						tableContext,
						appContext,
					}),
					key: importProvider.getKeyFromExportedTemplate({
						exportedTemplate,
						tableKey,
						tableContext,
						appContext,
					}),
				}
			})
			setExportedTemplateRows(exportedTemplateRows)
			setIsLoading(false)
		} catch (error) {
			showError(error)
			console.error(error)
			setExportedTemplateRows([])
			setIsLoading(false)
		}
	}, [tableContext, tableKey, appContext, templateProvider])
	
	return {
		exportedTemplateRows,
		isLoading,
		getExportedTemplates,
	}
}