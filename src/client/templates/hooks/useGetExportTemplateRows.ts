import {useCallback, useState} from "react";
import {IExportTemplateRow} from "@client/templates/types/templateRow";
import {useTemplatesProvider} from "@client/templates/hooks/useTemplatesProvider";
import {useTableKey} from "@client/publicHooks/useTableKey";
import {useAppContext} from "@client/publicHooks/useAppContext";
import {useTableContext} from "@client/publicHooks/useTableContext";
import {useShowError} from "@client/publicHooks/useShowError";

export function useGetExportTemplateRows(): {
	getExportTemplates: () => Promise<void>
	exportTemplateRows: IExportTemplateRow<any>[]
	isLoading: boolean
} {
	const [isLoading, setIsLoading] = useState(false)
	const [exportTemplateRows, setExportTemplateRows] = useState<IExportTemplateRow<any>[]>([])
	
	const templateProvider = useTemplatesProvider()
	const tableKey = useTableKey()
	const appContext = useAppContext()
	const tableContext = useTableContext()
	const showError = useShowError()
	
	const getExportTemplates = useCallback(async () => {
		const exportProvider = templateProvider?.exportProvider
		if (!exportProvider) {
			return
		}
		try {
			setIsLoading(true)
			const res = await exportProvider.getExportedTemplates({
				tableContext,
				tableKey,
				appContext,
			})
			const exportTemplateRows: IExportTemplateRow<any>[] = res.map((exportTemplate) => {
				return {
					exportTemplate,
					name: exportProvider.getNameFromExportedTemplate({
						exportedTemplate: exportTemplate,
						tableKey,
						tableContext,
						appContext,
					}),
					description: exportProvider.getDescriptionFromExportedTemplate({
						exportedTemplate: exportTemplate,
						tableKey,
						tableContext,
						appContext,
					}),
					key: exportProvider.getKeyFromExportedTemplate({
						exportedTemplate: exportTemplate,
						tableKey,
						tableContext,
						appContext,
					})
				}
			})
			setExportTemplateRows(exportTemplateRows)
			setIsLoading(false)
		} catch (error) {
			showError(error)
			console.error(error)
			setExportTemplateRows([])
			setIsLoading(false)
		}
	}, [tableContext, tableKey, appContext, templateProvider])
	
	return {
		exportTemplateRows,
		isLoading,
		getExportTemplates,
	}
}