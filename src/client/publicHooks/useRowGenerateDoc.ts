import {useCallback, useContext} from "react";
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
import {DocsProviderContextValue} from "@client/context";
import {useGetRowKeyCb} from "@client/publicHooks/useGetRowKeyCb";
import {useSetDocsCounts} from "@client/publicHooks/useSetDocsCounts";

export function useRowGenerateDoc<Row, Template, TableContext, AppContext>(): (row: Row, docType: string) => Promise<{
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
	const docsProvider = useContext(DocsProviderContextValue)
	const getRowKeyCb = useGetRowKeyCb()
	const setDocsCounts = useSetDocsCounts()
	
	return useCallback(async (row: Row, docType: string) => {
		if (!targetRowTemplate) {
			showError('Not a selectable template')
			return {
				error: true
			}
		}
		if (!docsProvider) {
			showError('Not found provider')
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
			await docsProvider.generateDoc({
				tableContext: tableContext as TableContext,
				tableKey,
				appContext: appContext as AppContext,
				template: targetRowTemplate.template as Template,
				rootContextData,
				mapperContextData,
				groupContextMapperData,
				docType,
				key: String(getRowKeyCb(row)),
				hasDeleteOldDoc: false,
			})
			await setDocsCounts()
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