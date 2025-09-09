import {useCallback, useContext, useState} from "react";
import {useTableContext} from "@client/publicHooks/useTableContext";
import {useTableKey} from "@client/publicHooks/useTableKey";
import {useAppContext} from "@client/publicHooks/useAppContext";
import {CustomColumn} from "@customColumns/types/customColumn";
import {CustomColumnsProviderContextValue} from "@client/context";
import {useShowError} from "@client/publicHooks/useShowError";
import {useSetCustomColumns} from "@client/publicHooks/useSetCustomColumns";

export function useSaveCustomColumn<Column>(): {
	addColumn: (props: {
		name: string
		customColumn: CustomColumn
	}) => Promise<{
		error: boolean
	}>
	updateColumn: (props: {
		name: string
		key: string
		customColumn: CustomColumn
		column: Column
	}) => Promise<{
		error: boolean
	}>
	isPending: boolean
} {
	const [isPending, setIsPending] = useState(false)
	
	const tableContext = useTableContext()
	const tableKey = useTableKey()
	const appContext = useAppContext()
	const setCustomColumns = useSetCustomColumns()
	const customColumnsProvider = useContext(CustomColumnsProviderContextValue)
	const showError = useShowError()
	
	const addColumn = useCallback(async (props: {
		name: string
		customColumn: CustomColumn
	}) => {
		if (!customColumnsProvider) {
			showError('Not found provider')
			return {
				error: true,
			}
		}
		try {
			setIsPending(true)
			await customColumnsProvider.addCustomColumn({
				tableContext,
				tableKey,
				appContext,
				customColumn: props.customColumn,
				key: customColumnsProvider.buildCustomColumnKey({
					tableKey,
					appContext,
					tableContext,
				}),
				name: props.name,
			})
			await setCustomColumns()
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
	}, [
		tableContext,
		tableKey,
		appContext,
	])
	
	const updateColumn = useCallback(async (props: {
		name: string
		key: string
		customColumn: CustomColumn
		column: Column
	}) => {
		if (!customColumnsProvider) {
			showError('Not found provider')
			return {
				error: true,
			}
		}
		try {
			setIsPending(true)
			await customColumnsProvider.updateCustomColumn({
				tableContext,
				tableKey,
				customColumn: props.customColumn,
				key: props.key,
				name: props.name,
				appContext,
				column: props.column
			})
			await setCustomColumns()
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
	}, [
		tableContext,
		tableKey,
		appContext,
	])
	
	return {
		isPending,
		addColumn,
		updateColumn,
	}
}