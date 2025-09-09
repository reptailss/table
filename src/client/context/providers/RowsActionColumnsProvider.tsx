import React, {ReactNode, useCallback, useLayoutEffect, useRef, useState} from 'react'
import {RowsActionColumnsContextSetter, RowsActionColumnsContextValue} from "@client/context";
import {IColumnsManager} from "@columns/interfaces/columnsManager";
import {IRowActionColumn} from '@columns/interfaces/rowActionColumn';

export const RowsActionColumnsProvider = ({
											  children,
											  columnsManager
										  }: {
	children: ReactNode
	columnsManager: IColumnsManager<any, any, any, any>
}) => {
	
	const [rowActionColumns, setRowActionColumns] = useState<IRowActionColumn<any, any, any, any>[]>(columnsManager.rowActionColumns);
	
	const originalRef = useRef<any>(null)
	
	useLayoutEffect(() => {
		
		originalRef.current = columnsManager.setRowActionColumns.bind(columnsManager)
		columnsManager.setRowActionColumns = (...args) => {
			const result = originalRef.current.apply(columnsManager, args);
			setRowActionColumns(args[0])
			return result;
		}
		
		return () => {
			columnsManager.setRowActionColumns = originalRef.current
		}
	}, [columnsManager])
	
	const onSetRowsActionColumns = useCallback((columns: IRowActionColumn<any, any, any, any>[]) => {
		columnsManager.rowActionColumns = columns;
		setRowActionColumns(columns)
	}, [columnsManager])
	
	return (
		<RowsActionColumnsContextSetter.Provider
			value={onSetRowsActionColumns}
		>
			<RowsActionColumnsContextValue.Provider
				value={rowActionColumns}
			>
				{children}
			</RowsActionColumnsContextValue.Provider>
		</RowsActionColumnsContextSetter.Provider>
	)
}

