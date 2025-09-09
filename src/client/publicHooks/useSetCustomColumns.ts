import {useCallback, useContext} from "react";
import {
	CustomColumnsProviderContextValue,
	CustomColumnsRowContextValueSetter,
	CustomGroupColumnsContextSetter,
	CustomRowColumnsContextSetter,
	HeadCustomRowColumnsContextSetter
} from "@client/context";
import {useTableKey} from "@client/publicHooks/useTableKey";
import {useTableContext} from "@client/publicHooks/useTableContext";
import {useAppContext} from "@client/publicHooks/useAppContext";
import {CustomColumnsFactory} from "@customColumns/factory/CustomColumnsFactory";
import {useGetRowKeyCb} from "@client/publicHooks/useGetRowKeyCb";
import {useRowColumns} from "@client/publicHooks/useRowColumns";
import {CustomColumnRow} from "@client/customColumns/types";
import {useShowError} from "@client/publicHooks/useShowError";

export function useSetCustomColumns():()=>Promise<{
	error:boolean
}> {
	
	const appContext = useAppContext();
	const tableContext = useTableContext();
	const tableKey = useTableKey();
	const rowColumns = useRowColumns()
	const getRowKeyCb = useGetRowKeyCb()
	const customColumnsProvider = useContext(CustomColumnsProviderContextValue)
	const setRowCustomColumns = useContext(CustomRowColumnsContextSetter)
	const setHeadCustomColumns = useContext(HeadCustomRowColumnsContextSetter)
	const setCustomColumnsRow = useContext(CustomColumnsRowContextValueSetter)
	const setGroupCustomColumns = useContext(CustomGroupColumnsContextSetter)
	const showError = useShowError()
	
	return useCallback(async () => {
			if (!customColumnsProvider) {
				showError('Not found provider')
				return {
					error: true,
				}
			}
			try {
				const columns = await customColumnsProvider.getColumns({
					appContext,
					tableContext,
					tableKey
				})
				const customColumnRows: CustomColumnRow<any>[] = columns.map((column) => {
					return {
						column,
						key: customColumnsProvider.getCustomColumnKeyFromColumn({
							column,
							appContext,
							tableContext,
							tableKey,
						}),
						name: customColumnsProvider.getCustomColumnNameFromColumn({
							column,
							appContext,
							tableContext,
							tableKey,
						}),
						customColumn: customColumnsProvider.getCustomColumnFromColumn({
							column,
							appContext,
							tableContext,
							tableKey,
						})
					}
				})
				const newColumns = CustomColumnsFactory.createCustomColumns(
					customColumnRows,
					rowColumns,
					getRowKeyCb
				)
				setCustomColumnsRow(customColumnRows)
				setHeadCustomColumns(newColumns.headColumns)
				setRowCustomColumns(newColumns.rowColumns)
				setGroupCustomColumns(newColumns.groupColumns)
				return {
					error: false,
				}
			} catch (error) {
				console.error(error)
				showError(error)
				setRowCustomColumns([])
				setHeadCustomColumns([])
				return {
					error: true,
				}
			}
			
		}, [
			customColumnsProvider,
			appContext,
			appContext,
			tableContext,
			tableKey,
			rowColumns,
			getRowKeyCb
		]
	)
}