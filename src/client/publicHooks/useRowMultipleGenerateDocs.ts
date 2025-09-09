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
import {useFilteredRows} from "@client/publicHooks/useFilteredRows";
import {useSelectedRows} from "@client/publicHooks/useSelectedRows";
import {ContextGroupMapperData, ContextMapperData, ContextRootData} from "@contextData/types";
import {useGetRowKeyCb} from "@client/publicHooks/useGetRowKeyCb";
import {useTargetRowTemplate} from "@client/publicHooks/useTargetRowTemplate";
import {useSetDocsCounts} from "@client/publicHooks/useSetDocsCounts";

export function useRowMultipleGenerateDocs<Template, TableContext, AppContext>(): {
	isPending: boolean
	generateDocs: (docType: string) => Promise<{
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
	
	const targetRowTemplate = useTargetRowTemplate()
	const filteredRows = useFilteredRows()
	const selectedRows = useSelectedRows()
	const getRowKeyCb = useGetRowKeyCb()
	
	const generateDocs = async (docType: string) => {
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
			setIsPending(true)
			const filteredRowsAndSelect = filteredRows.filter((row) => {
				return selectedRows.isSelectRow(row)
			})
			const allRowsColumns = [
				...rowsColumns,
				...rowCustomColumns,
			]
			
			const data: {
				key: string
				rootContextData: ContextRootData
				mapperContextData: ContextMapperData
				groupContextMapperData: ContextGroupMapperData
			}[] = []
			
			for (const row of filteredRowsAndSelect) {
				const {
					rootContextData,
					mapperContextData,
					groupContextMapperData,
				} = await ContextDataBuilder.buildRowContextData({
					row,
					tableContext,
					appContext,
					rowsColumns: allRowsColumns,
					rowManager: templateManager.rowManager,
					translate
				})
				data.push({
					rootContextData,
					mapperContextData,
					groupContextMapperData,
					key: String(getRowKeyCb(row)),
				})
			}
			await docsProvider.generateMultipleDocs({
				tableContext: tableContext as TableContext,
				tableKey,
				appContext: appContext as AppContext,
				template: targetRowTemplate.template as Template,
				docType,
				hasDeleteOldDoc: false,
				data,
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
		generateDocs,
		isPending,
	}
	
}