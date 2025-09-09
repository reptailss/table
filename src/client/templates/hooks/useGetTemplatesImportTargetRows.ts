import {useCallback, useState} from "react";
import {ITemplateImportTargetRow} from "@client/templates/types/templateRow";
import {ClientErrorsHelper} from "@client/errors/ClientErrorsHelper";
import {useTemplatesProvider} from "@client/templates/hooks/useTemplatesProvider";
import {useTableKey} from "@client/publicHooks/useTableKey";
import {useAppContext} from "@client/publicHooks/useAppContext";
import {useTableContext} from "@client/publicHooks/useTableContext";
import {useShowError} from "@client/publicHooks/useShowError";

export function useGetTemplatesImportTargetRows(): {
	getTemplateImportTargets: () => Promise<void>
	templateImportTargetRows: ITemplateImportTargetRow<any>[]
	isLoading: boolean
} {
	const [isLoading, setIsLoading] = useState(false)
	const [templateImportTargetRows, setTemplateImportTargetRows] = useState<ITemplateImportTargetRow<any>[]>([])
	
	const tableKey = useTableKey()
	const appContext = useAppContext()
	const tableContext = useTableContext()
	const templateProvider = useTemplatesProvider()
	const showError = useShowError()
	
	const getTemplateImportTargets = useCallback(async () => {
		const importProvider = templateProvider.importProvider
		if (!importProvider) {
			return
		}
		try {
			setIsLoading(true)
			const res = await importProvider.getImportTargets({
				tableContext,
				tableKey,
				appContext,
			})
			const exportedTemplateRows: ITemplateImportTargetRow<any>[] = res.map((importTarget) => {
				return {
					importTarget,
					name: importProvider.getNameFromImportTarget({
						importTarget,
						tableKey,
						tableContext,
						appContext,
					}),
					key: importProvider.getKeyFromImportTarget({
						importTarget,
						tableKey,
						tableContext,
						appContext,
					}),
				}
			})
			setTemplateImportTargetRows(exportedTemplateRows)
			setIsLoading(false)
		} catch (error) {
			showError(error)
			console.error(error)
			setTemplateImportTargetRows([])
			setIsLoading(false)
		}
	}, [tableContext, tableKey, appContext, templateProvider.importProvider])
	
	return {
		templateImportTargetRows,
		isLoading,
		getTemplateImportTargets,
	}
}