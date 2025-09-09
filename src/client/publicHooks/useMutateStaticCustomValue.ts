import {useCallback, useContext, useState} from "react";
import {useShowError} from "@client/publicHooks/useShowError";
import {useTableContext} from "@client/publicHooks/useTableContext";
import {useTableKey} from "@client/publicHooks/useTableKey";
import {useAppContext} from "@client/publicHooks/useAppContext";
import {CustomColumnsProviderContextValue, CustomColumnsRowContextValue} from "@client/context";
import {StaticCustomColumn} from "@customColumns/types/staticColumn";
import {useGetRowKeyCb} from "@client/publicHooks/useGetRowKeyCb";
import {useSetCustomColumns} from "@client/publicHooks/useSetCustomColumns";

export function useMutateStaticCustomValue(): {
	saveValue: (
		value: string | number,
		rowKey: string | number,
		columnKey: string
	) => Promise<{
		error: boolean
	}>
	deleteValue: (
		rowKey: string | number,
		columnKey: string
	) => Promise<{
		error: boolean
	}>
	isPending: boolean
} {
	const [isPending, setIsPending] = useState<boolean>(false)
	
	const tableContext = useTableContext()
	const tableKey = useTableKey()
	const appContext = useAppContext()
	const setCustomColumns = useSetCustomColumns()
	const customColumnsProvider = useContext(CustomColumnsProviderContextValue)
	const showError = useShowError()
	const customColumnsRows = useContext(CustomColumnsRowContextValue)
	const getRowKeyCb = useGetRowKeyCb()
	
	const saveValue = useCallback(async (
		value: string | number,
		rowKey: string | number,
		columnKey: string
	) => {
		if (!customColumnsProvider) {
			showError('Not found provider')
			return {
				error: true
			}
		}
		setIsPending(true)
		try {
			setIsPending(false)
			const customColumnRow = customColumnsRows.find((col) => col.key === columnKey) || null
			if (!customColumnRow) {
				return {
					error: true,
				}
			}
			const staticColumn: StaticCustomColumn = customColumnRow.customColumn as StaticCustomColumn
			await customColumnsProvider.updateCustomColumn({
				tableContext,
				tableKey,
				customColumn: {
					...staticColumn,
					values: {
						...staticColumn.values,
						[rowKey]: value as any
					}
				},
				key: customColumnRow.key,
				name: customColumnRow.name,
				appContext,
				column: customColumnRow.column
			})
			await setCustomColumns()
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
	}, [getRowKeyCb])
	
	const deleteValue = useCallback(async (
		rowKey: string | number,
		columnKey: string
	) => {
		if (!customColumnsProvider) {
			showError('Not found provider')
			return {
				error: true
			}
		}
		setIsPending(true)
		try {
			setIsPending(false)
			const customColumnRow = customColumnsRows.find((col) => col.key === columnKey) || null
			if (!customColumnRow) {
				return {
					error: true,
				}
			}
			const staticColumn: StaticCustomColumn = customColumnRow.customColumn as StaticCustomColumn
			
			const newValue = {
				...staticColumn.values
			}
			if (rowKey in newValue) {
				delete newValue[rowKey]
			}
			await customColumnsProvider.updateCustomColumn({
				tableContext,
				tableKey,
				customColumn: {
					...staticColumn,
					values: newValue as any
				},
				key: customColumnRow.key,
				name: customColumnRow.name,
				appContext,
				column: customColumnRow.column
			})
			await setCustomColumns()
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
	}, [getRowKeyCb])
	
	return {
		saveValue,
		deleteValue,
		isPending
	}
	
}