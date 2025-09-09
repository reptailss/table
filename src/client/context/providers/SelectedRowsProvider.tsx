import React, {ReactNode, useCallback, useLayoutEffect, useMemo, useRef} from 'react'
import {SelectedRowsContextValue} from "@client/context";
import {ISelectedRowsManager} from "@selectedRows/interfaces/selectedRowsManager";
import {useFilteredRows} from "@client/publicHooks/useFilteredRows";
import {useRerenderTable} from "@client/publicHooks/useRerenderTable";

export const SelectedRowsProvider = ({children, selectedRowsManager}: {
	children: ReactNode
	selectedRowsManager: ISelectedRowsManager<any>,
}) => {
	
	const rows = useFilteredRows()
	const originalRef = useRef<any>(null)
	const rerenderTable = useRerenderTable()
	const isSelectRow = useCallback((row: any) => {
		return selectedRowsManager.isSelectRow.call(selectedRowsManager, row)
	}, [selectedRowsManager])
	
	const selectRow = useCallback((row: any) => {
		selectedRowsManager.selectRow.call(selectedRowsManager, row)
	}, [selectedRowsManager])
	
	const unselectRow = useCallback((row: any) => {
		selectedRowsManager.unselectRow.call(selectedRowsManager, row)
	}, [selectedRowsManager])
	
	const selectAllRows = useCallback(() => {
		selectedRowsManager.selectAllRows.call(selectedRowsManager, rows)
		rerenderTable()
	}, [selectedRowsManager, rows])
	
	const deselectAllRows = useCallback(() => {
		selectedRowsManager.deselectAllRows.call(selectedRowsManager, rows)
		rerenderTable()
	}, [selectedRowsManager, rows])
	
	useLayoutEffect(() => {
		originalRef.current = selectedRowsManager.rerenderRows.bind(selectedRowsManager);
		selectedRowsManager.rerenderRows = (...args) => {
			const result = originalRef.current.apply(selectedRowsManager, args);
			rerenderTable()
			return result;
		}
		
		return () => {
			selectedRowsManager.rerenderRows = originalRef.current
		}
	}, [selectedRowsManager]);
	
	const value = useMemo(() => {
		return {
			isSelectRow,
			selectRow,
			unselectRow,
			selectAllRows,
			deselectAllRows,
		}
	}, [
		isSelectRow,
		selectRow,
		unselectRow,
		selectAllRows,
		deselectAllRows,
	])
	
	return (
		<SelectedRowsContextValue.Provider
			value={value}
		>
			{children}
		</SelectedRowsContextValue.Provider>
	
	)
}

