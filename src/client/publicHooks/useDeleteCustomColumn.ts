import {useCallback, useContext, useState} from "react";
import {useTableContext} from "@client/publicHooks/useTableContext";
import {useTableKey} from "@client/publicHooks/useTableKey";
import {useAppContext} from "@client/publicHooks/useAppContext";
import {CustomColumnsProviderContextValue} from "@client/context";
import {useShowError} from "@client/publicHooks/useShowError";
import {CustomColumn} from "@customColumns/types/customColumn";
import {useSetCustomColumns} from "@client/publicHooks/useSetCustomColumns";

export function useDeleteCustomColumn<Column>(): {
	deleteCustomColumn: (props: {
		column: Column
		customColumn: CustomColumn
		name: string
		key: string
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
	const showError = useShowError()
	const customColumnsProvider = useContext(CustomColumnsProviderContextValue)
	
	const deleteCustomColumn = useCallback(async (props: {
		column: Column
		customColumn: CustomColumn
		name: string
		key: string
	}) => {
		if (!customColumnsProvider) {
			showError('Not found provider')
			return {
				error: true,
			}
		}
		try {
			setIsPending(true)
			await customColumnsProvider.deleteCustomColumn({
				tableContext,
				tableKey,
				appContext,
				column: props.column,
				customColumn: props.customColumn,
				name: props.name,
				key: props.key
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
		deleteCustomColumn,
	}
}