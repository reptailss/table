import React, {ReactNode, useCallback, useLayoutEffect, useRef, useState} from 'react'
import {RowColumnsContextSetter, RowColumnsContextValue} from "@client/context";
import {IRowColumn} from "@columns/interfaces/rowColumn";
import {IColumnsManager} from "@columns/interfaces/columnsManager";

export const RowsColumnsProvider = ({
										children,
										columnsManager
									}: {
	children: ReactNode
	columnsManager: IColumnsManager<any, any, any, any>
}) => {
	
	const [rowsColumns, setRowsColumns] = useState<IRowColumn<unknown, unknown>[]>(columnsManager.rowsColumns);
	
	const originalRef = useRef<any>(null)
	
	useLayoutEffect(() => {
		
		originalRef.current = columnsManager.setRowsColumns.bind(columnsManager)
		columnsManager.setRowsColumns = (...args) => {
			const result = originalRef.current.apply(columnsManager, args);
			setRowsColumns(args[0])
			return result;
		}
		
		return () => {
			columnsManager.setRowsColumns = originalRef.current
		}
	}, [columnsManager])
	
	const onSetRowsColumns = useCallback((columns: IRowColumn<any, any>[]) => {
		columnsManager.rowsColumns = columns;
		setRowsColumns(columns)
	}, [columnsManager])
	
	return (
		<RowColumnsContextSetter.Provider
			value={onSetRowsColumns}
		>
			<RowColumnsContextValue.Provider
				value={rowsColumns}
			>
				{children}
			</RowColumnsContextValue.Provider>
		</RowColumnsContextSetter.Provider>
	)
}

