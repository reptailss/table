import {useCallback} from "react";
import {ContextDataBuilder} from "@contextData/builder/ContextDataBuilder";
import {OperationValuesBuilder} from "@operations/builder/OperationValuesBuilder";
import {useAppContext} from "@client/publicHooks/useAppContext";
import {useTableContext} from "@client/publicHooks/useTableContext";
import {useTableKey} from "@client/publicHooks/useTableKey";
import {useRowColumns} from "@client/publicHooks/useRowColumns";
import {useTemplateManager} from "@client/templates/hooks/useTemplateManager";
import {useSetIsLoadingTable} from "@client/publicHooks/useSetIsLoadingTable";
import {useFilteredRows} from "@client/publicHooks/useFilteredRows";
import {useSelectedRows} from "@client/publicHooks/useSelectedRows";
import {useSelectedGroups} from "@client/publicHooks/useSelectedGroups";
import {useTranslate} from "@client/publicHooks/useTranslate";
import {useShowError} from "@client/publicHooks/useShowError";
import {useTargetGroupColumns} from "@client/publicHooks/useTargetGroupColumns";
import {IExportProvider} from "@exports/interfaces/exportProvider";
import {ExportContentDefaultBuilder} from "@exports/builder/ExportContentDefaultBuilder";

export function useDefaultExport<Template, TableContext, AppContext>(): (exportProvider: IExportProvider<Template, TableContext, AppContext>) => Promise<{
	error: boolean
}> {
	const appContext = useAppContext()
	const tableContext = useTableContext()
	const tableKey = useTableKey()
	const rowsColumns = useRowColumns()
	const templateManager = useTemplateManager()
	const setIsLoadingTable = useSetIsLoadingTable()
	const filteredRows = useFilteredRows()
	const selectedRows = useSelectedRows()
	const selectedGroups = useSelectedGroups()
	const translate = useTranslate()
	const targetGroupColumns = useTargetGroupColumns()
	const showError = useShowError()
	
	return useCallback(async (exportProvider: IExportProvider<Template, TableContext, AppContext>) => {
		const filteredRowsAndSelect = filteredRows.filter((row) => {
			return selectedRows.isSelectRow(row)
		})
		try {
			setIsLoadingTable(true)
			const {
				rootContextData,
				mapperContextData,
				groupContextMapperData,
			} = await ContextDataBuilder.buildRowsContextData({
				rows: filteredRowsAndSelect,
				tableContext,
				appContext,
				rowsColumns,
				rowsManager: templateManager.rowsManager,
				groupRows: [],
				buildType: 'rows',
				rowsOperationValues: OperationValuesBuilder.buildOperationValues({
					rowsColumns,
					rows: filteredRowsAndSelect,
				}),
				translate,
			})
			await exportProvider.runExportFromContent({
				tableContext: tableContext as TableContext,
				tableKey,
				appContext: appContext as AppContext,
				content: ExportContentDefaultBuilder.build({
					groupColumns: targetGroupColumns,
					rowsColumns,
					translate,
				}),
				rootContextData,
				mapperContextData,
				groupContextMapperData,
			})
			setIsLoadingTable(false)
			return {
				error: false
			}
		} catch (error) {
			setIsLoadingTable(false)
			console.error(error)
			showError(error)
			return {
				error: true
			}
		}
	}, [
		rowsColumns,
		filteredRows,
		selectedRows,
		selectedGroups,
	])
}