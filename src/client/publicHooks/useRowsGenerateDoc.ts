import {useContext, useState} from "react";
import {useAppContext} from "@client/publicHooks/useAppContext";
import {useTableContext} from "@client/publicHooks/useTableContext";
import {useTableKey} from "@client/publicHooks/useTableKey";
import {ContextDataBuilder} from "@contextData/builder/ContextDataBuilder";
import {useRowColumns} from "@client/publicHooks/useRowColumns";
import {useTemplateManager} from "@client/templates/hooks/useTemplateManager";
import {useTranslate} from "@client/publicHooks/useTranslate";
import {useRowCustomColumns} from "@client/publicHooks/useRowCustomColumns";
import {useShowError} from "@client/publicHooks/useShowError";
import {DocsProviderContextValue} from "@client/context";
import {GroupRowsBuilder} from "@groupsManager/builders/GroupRowsBuilder";
import {OperationValuesBuilder} from "@operations/builder/OperationValuesBuilder";
import {IGroupColumn} from "@columns/interfaces/groupColumn";
import {useTargetRowsTemplate} from "@client/publicHooks/useTargetRowsTemplate";
import {useFilteredRows} from "@client/publicHooks/useFilteredRows";
import {useSelectedRows} from "@client/publicHooks/useSelectedRows";
import {useSelectedGroups} from "@client/publicHooks/useSelectedGroups";
import {useGroupColumns} from "@client/publicHooks/useGroupColumns";
import {useSetDocsCounts} from "@client/publicHooks/useSetDocsCounts";

export function useRowsGenerateDoc<Template, TableContext, AppContext>(): {
	isPending: boolean
	generateDoc: (docType: string) => Promise<{
		error: boolean
	}>
} {
	
	const [isPending, setIsPending] = useState<boolean>(false);
	
	const appContext = useAppContext()
	const tableContext = useTableContext()
	const tableKey = useTableKey()
	const rowsColumns = useRowColumns()
	const rowCustomColumns = useRowCustomColumns()
	const templateManager = useTemplateManager()
	const translate = useTranslate()
	const showError = useShowError()
	const docsProvider = useContext(DocsProviderContextValue)
	const setDocsCounts = useSetDocsCounts()
	
	const targetRowsTemplate = useTargetRowsTemplate()
	const filteredRows = useFilteredRows()
	const selectedRows = useSelectedRows()
	const selectedGroups = useSelectedGroups()
	const groupColumns = useGroupColumns()
	
	const generateDoc = async (docType: string) => {
		if (!targetRowsTemplate || !docsProvider) {
			return {
				error: true,
			}
		}
		try {
			setIsPending(true)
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
			const {
				rootContextData,
				mapperContextData,
				groupContextMapperData,
			} = await ContextDataBuilder.buildRowsContextData({
				rows: buildType === 'rows' ? filteredRowsAndSelect : [],
				tableContext,
				appContext,
				rowsColumns: allRowsColumns,
				rowsManager: templateManager.rowsManager,
				groupRows: buildType === 'group' ? GroupRowsBuilder.buildGroupRows(filteredRows, templateGroupColumn)
					.filter((group) => {
						return selectedGroups.isSelectGroup(group.groupKey)
					}).map((group) => {
						return {
							rows: group.rows.filter((row) => {
								return selectedRows.isSelectRow(row)
							}),
							groupValues: group.groupValues,
							groupKey: group.groupKey
						}
					}) : [],
				buildType,
				rowsOperationValues: OperationValuesBuilder.buildOperationValues({
					rowsColumns: allRowsColumns,
					rows: filteredRowsAndSelect,
				}),
				translate,
			})
			await docsProvider.generateDoc({
				tableContext: tableContext as TableContext,
				tableKey,
				appContext: appContext as AppContext,
				template: targetRowsTemplate.template as Template,
				rootContextData,
				mapperContextData,
				groupContextMapperData,
				docType,
				key: 'rows',
				hasDeleteOldDoc: false,
			})
			await setDocsCounts()
			setIsPending(false)
			return {
				error: false,
			}
		} catch (error) {
			console.error(error)
			showError(error)
			setIsPending(false)
			return {
				error: true,
			}
		}
	}
	
	return {
		generateDoc,
		isPending,
	}
	
}