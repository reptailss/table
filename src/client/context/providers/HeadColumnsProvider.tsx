import React, {ReactNode, useCallback, useLayoutEffect, useRef, useState} from 'react'
import {HeadColumnsContextSetter, HeadColumnsContextValue} from "@client/context";
import {IHeadColumn} from "@columns/interfaces/headColumn";
import {IColumnsManager} from "@columns/interfaces/columnsManager";

export const HeadsColumnsProvider = ({
										 children,
										 columnsManager
									 }: {
	children: ReactNode
	columnsManager: IColumnsManager<any, any, any, any>
}) => {
	
	const [headColumns, setHeadColumns] = useState<IHeadColumn<unknown>[]>(columnsManager.headColumns);
	const originalRef = useRef<any>(null)
	
	
	useLayoutEffect(() => {
		originalRef.current = columnsManager.setHeadColumns.bind(columnsManager);
		columnsManager.setHeadColumns = (...args) => {
			const result = originalRef.current.apply(columnsManager, args);
			setHeadColumns(args[0])
			return result;
		}
		
		return () => {
			columnsManager.setHeadColumns = originalRef.current
		}
	}, []);
	
	const onSetHeadColumns = useCallback((headColumns: IHeadColumn<any>[]) => {
		setHeadColumns(headColumns)
		columnsManager.headColumns = headColumns
	}, [columnsManager])
	
	return (
		<HeadColumnsContextSetter.Provider
			value={onSetHeadColumns}
		>
			<HeadColumnsContextValue.Provider
				value={headColumns}
			>
				{children}
			</HeadColumnsContextValue.Provider>
		</HeadColumnsContextSetter.Provider>
	)
}

