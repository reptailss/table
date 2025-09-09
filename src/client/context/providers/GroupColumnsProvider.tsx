import React, {ReactNode, useCallback, useLayoutEffect, useRef, useState} from 'react'
import {GroupColumnsContextValue, SetGroupColumnsContextSetter} from "@client/context";
import {IGroupColumn} from "@columns/interfaces/groupColumn";
import {ColumnsManager} from "@columns/ColumnsManager";

export const GroupColumnsProvider = ({
										 children,
										 columnsManager
									 }: {
	children: ReactNode
	columnsManager: ColumnsManager<any, any, any,any>
}) => {
	
	const [groupColumns, setGroupColumns] = useState<IGroupColumn<unknown>[]>(columnsManager.groupColumns);
	const originalRef = useRef<any>(null)
	
	
	useLayoutEffect(() => {
		originalRef.current = columnsManager.setGroupColumns.bind(columnsManager);
		columnsManager.setGroupColumns = (...args) => {
			const result = originalRef.current.apply(columnsManager, args);
			setGroupColumns(args[0])
			return result;
		}
		
		return () => {
			columnsManager.setGroupColumns = originalRef.current
		}
	}, []);
	
	const onSetTargetGroupColumns = useCallback((groupColumns: IGroupColumn<any>[]) => {
		setGroupColumns(groupColumns)
		columnsManager.groupColumns = groupColumns
	}, [columnsManager])
	
	return (
		<SetGroupColumnsContextSetter.Provider
			value={onSetTargetGroupColumns}
		>
			<GroupColumnsContextValue.Provider
				value={groupColumns}
			>
				{children}
			</GroupColumnsContextValue.Provider>
		</SetGroupColumnsContextSetter.Provider>
	)
}

