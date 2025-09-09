import {useCallback} from "react";
import {IExportProvider} from "@exports/interfaces/exportProvider";
import {useAppContext} from "@client/publicHooks/useAppContext";
import {useTableContext} from "@client/publicHooks/useTableContext";
import {useTableKey} from "@client/publicHooks/useTableKey";
import {useTargetRowTemplate} from "@client/publicHooks/useTargetRowTemplate";
import {ContextDataBuilder} from "@contextData/builder/ContextDataBuilder";
import {useRowColumns} from "@client/publicHooks/useRowColumns";
import {useTemplateManager} from "@client/templates/hooks/useTemplateManager";
import {useSetIsLoadingTable} from "@client/publicHooks/useSetIsLoadingTable";
import {useTranslate} from "@client/publicHooks/useTranslate";
import {useRowCustomColumns} from "@client/publicHooks/useRowCustomColumns";
import {useShowError} from "@client/publicHooks/useShowError";

export function useRowExport<Row, Template, TableContext, AppContext>(): ({
																			  row,
																			  exportProvider,
																		  }: {
	row: Row
	exportProvider: IExportProvider<Template, TableContext, AppContext>
}) => Promise<{
	error: boolean
}> {
	
	const appContext = useAppContext()
	const tableContext = useTableContext()
	const tableKey = useTableKey()
	const targetRowTemplate = useTargetRowTemplate()
	const rowsColumns = useRowColumns()
	const rowCustomColumns = useRowCustomColumns()
	const templateManager = useTemplateManager()
	const setIsLoadingTable = useSetIsLoadingTable()
	const translate = useTranslate()
	const showError = useShowError()
	
	return useCallback(async ({
								  row,
								  exportProvider,
							  }: {
		row: Row
		exportProvider: IExportProvider<Template, TableContext, AppContext>
	}) => {
		if (!targetRowTemplate) {
			showError('Not a selectable template')
			return {
				error: true
			}
		}
		try {
			setIsLoadingTable(true)
			const {
				rootContextData,
				mapperContextData,
				groupContextMapperData,
			} = await ContextDataBuilder.buildRowContextData({
				row,
				tableContext,
				appContext,
				rowsColumns: [
					...rowsColumns,
					...rowCustomColumns,
				],
				rowManager: templateManager.rowManager,
				translate
				
			})
			await exportProvider.runExportFromTemplate({
				tableContext: tableContext as TableContext,
				tableKey,
				appContext: appContext as AppContext,
				template: targetRowTemplate.template as Template,
				rootContextData,
				mapperContextData,
				groupContextMapperData,
			})
			setIsLoadingTable(false)
			return {
				error: false
			}
		} catch (error) {
			console.error(error)
			showError(error)
			setIsLoadingTable(false)
			return {
				error: true
			}
		}
	}, [
		targetRowTemplate,
		tableContext,
		appContext,
		rowsColumns,
		rowCustomColumns,
		templateManager.rowManager,
	])
}