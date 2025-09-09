import {useCallback, useState} from "react";
import {ITemplateForExportRow} from "@client/templates/types/templateRow";
import {ClientErrorsHelper} from "@client/errors/ClientErrorsHelper";
import {useTemplatesProvider} from "@client/templates/hooks/useTemplatesProvider";
import {useTableKey} from "@client/publicHooks/useTableKey";
import {useAppContext} from "@client/publicHooks/useAppContext";
import {useTableContext} from "@client/publicHooks/useTableContext";
import {useShowError} from "@client/publicHooks/useShowError";

export function useGetTemplatesForExportRows(): {
	getTemplates: () => Promise<void>
	templateRows: ITemplateForExportRow<any>[]
	isLoading: boolean
} {
	const [isLoading, setIsLoading] = useState(false)
	const [templateRows, setTemplateRows] = useState<ITemplateForExportRow<any>[]>([])
	
	const templateProvider = useTemplatesProvider()
	const tableKey = useTableKey()
	const appContext = useAppContext()
	const tableContext = useTableContext()
	const showError = useShowError()
	
	const getTemplates = useCallback(async () => {
		const exportProvider = templateProvider.exportProvider
		
		if (!exportProvider) {
			return
		}
		try {
			setIsLoading(true)
			const res = await exportProvider.getTemplatesForExport({
				tableContext,
				tableKey,
				appContext
			})
			const templateRows: ITemplateForExportRow<any>[] = res.map((template) => {
				return {
					template,
					name: exportProvider.getNameFromTemplate({
						template,
						tableKey,
						tableContext,
						appContext,
					}),
					key: exportProvider.getKeyFromTemplate({
						template,
						tableKey,
						tableContext,
						appContext,
					})
				}
			})
			setTemplateRows(templateRows)
			setIsLoading(false)
		} catch (error) {
			showError(error)
			console.error(error)
			setTemplateRows([])
			setIsLoading(false)
		}
	}, [tableContext, tableKey, appContext, templateProvider.exportProvider])
	
	return {
		templateRows,
		isLoading,
		getTemplates,
	}
}