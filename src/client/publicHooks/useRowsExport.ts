import {useCallback} from "react";
import {IExportProvider} from "@exports/interfaces/exportProvider";
import {useAppContext} from "@client/publicHooks/useAppContext";
import {useTableContext} from "@client/publicHooks/useTableContext";
import {useTableKey} from "@client/publicHooks/useTableKey";
import {ContextDataBuilder} from "@contextData/builder/ContextDataBuilder";
import {useRowColumns} from "@client/publicHooks/useRowColumns";
import {useTemplateManager} from "@client/templates/hooks/useTemplateManager";
import {useSetIsLoadingTable} from "@client/publicHooks/useSetIsLoadingTable";
import {useGroupRows} from "@client/publicHooks/useGroupRows";
import {OperationValuesBuilder} from "@operations/builder/OperationValuesBuilder";
import {useFilteredRows} from "@client/publicHooks/useFilteredRows";
import {useSelectedRows} from "@client/publicHooks/useSelectedRows";
import {useSelectedGroups} from "@client/publicHooks/useSelectedGroups";
import {useTargetRowsTemplate} from "@client/publicHooks/useTargetRowsTemplate";
import {GroupRowsBuilder} from "@groupsManager/builders/GroupRowsBuilder";
import {useGroupColumns} from "@client/publicHooks/useGroupColumns";
import {IGroupColumn} from "@columns/interfaces/groupColumn";
import {useTranslate} from "@client/publicHooks/useTranslate";
import {useRowCustomColumns} from "@client/publicHooks/useRowCustomColumns";
import {useShowError} from "@client/publicHooks/useShowError";

export function useRowsExport<Template, TableContext, AppContext>():(exportProvider: IExportProvider<Template, TableContext, AppContext>)=>Promise<{
	error:boolean
}> {
	
	const appContext = useAppContext()
	const tableContext = useTableContext()
	const tableKey = useTableKey()
	const targetRowsTemplate = useTargetRowsTemplate()
	const rowsColumns = useRowColumns()
	const templateManager = useTemplateManager()
	const setIsLoadingTable = useSetIsLoadingTable()
	const groupRows = useGroupRows()
	const filteredRows = useFilteredRows()
	const selectedRows = useSelectedRows()
	const selectedGroups = useSelectedGroups()
	const groupColumns = useGroupColumns()
	const translate = useTranslate()
	const rowCustomColumns = useRowCustomColumns()
	const showError = useShowError()
	
	return useCallback(async (exportProvider: IExportProvider<Template, TableContext, AppContext>) => {
		if (!targetRowsTemplate) {
			showError('Not a selectable template')
			return {
				error:true
			}
		}
		const templateGroupColumn: IGroupColumn<any>[] = targetRowsTemplate.groupKeys.map((key) => {
			return groupColumns.find((col) => col.key === key)
		}).filter((col) => !!col) as IGroupColumn<any>[]
		const buildType = targetRowsTemplate.groupKeys.length >= 1 ? 'group' : 'rows'
		const filteredRowsAndSelect = filteredRows.filter((row) => {
			return selectedRows.isSelectRow(row)
		})
		const allRowsColumns = [
			...rowsColumns,
			...rowCustomColumns,
		]
		try {
			setIsLoadingTable(true)
			const {
				rootContextData,
				mapperContextData,
				groupContextMapperData,
			} = await ContextDataBuilder.buildRowsContextData({
				rows: buildType === 'rows' ? filteredRowsAndSelect : [],
				tableContext,
				appContext,
				rowsColumns:allRowsColumns,
				rowsManager: templateManager.rowsManager,
				groupRows: buildType === 'group' ? GroupRowsBuilder.buildGroupRows(filteredRows, templateGroupColumn)
					.filter((group) => {
						return selectedGroups.isSelectGroup(group.groupKey)
					}).map((group)=>{
						return {
							rows:group.rows.filter((row) => {
								return selectedRows.isSelectRow(row)
							}),
							groupValues:group.groupValues,
							groupKey:group.groupKey
						}
					}) : [],
				buildType,
				rowsOperationValues: OperationValuesBuilder.buildOperationValues({
					rowsColumns:allRowsColumns,
					rows: filteredRowsAndSelect,
				}),
				translate,
			})
			await exportProvider.runExportFromTemplate({
				tableContext: tableContext as TableContext,
				tableKey,
				appContext: appContext as AppContext,
				template: targetRowsTemplate.template as Template,
				rootContextData,
				mapperContextData,
				groupContextMapperData,
			})
			setIsLoadingTable(false)
			return {
				error:false
			}
		} catch (error) {
			console.error(error)
			showError(error)
			setIsLoadingTable(false)
			return {
				error:true
			}
		}
	}, [
		targetRowsTemplate,
		tableContext,
		appContext,
		rowsColumns,
		templateManager.rowsManager,
		groupRows,
		filteredRows,
		selectedRows,
		selectedGroups,
		rowCustomColumns
	])
}