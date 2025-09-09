import React, {ReactNode, useCallback, useLayoutEffect, useRef, useState} from 'react'
import {
	HeadColumnsContextSetter,
	HeadColumnsContextValue,
	SetTargetGroupColumnsContextSetter,
	TargetGroupColumnsContextValue
} from "@client/context";
import {IHeadColumn} from "@columns/interfaces/headColumn";
import {IColumnsManager} from "@columns/interfaces/columnsManager";
import {GroupsManager} from "@groupsManager/GroupsManager";
import {IGroupColumn} from "@columns/interfaces/groupColumn";

export const TargetGroupColumnsProvider = ({
										 children,
											   groupsManager
									 }: {
	children: ReactNode
	groupsManager: GroupsManager<unknown>
}) => {
	
	const [targetGroupColumns, setTargetGroupColumns] = useState<IGroupColumn<unknown>[]>(groupsManager.targetGroupColumns);
	const originalRef = useRef<any>(null)
	
	
	useLayoutEffect(() => {
		originalRef.current = groupsManager.setTargetGroupColumns.bind(groupsManager);
		groupsManager.setTargetGroupColumns = (...args) => {
			const result = originalRef.current.apply(groupsManager, args);
			setTargetGroupColumns(args[0])
			return result;
		}
		
		return () => {
			groupsManager.setTargetGroupColumns = originalRef.current
		}
	}, []);
	
	const onSetTargetGroupColumns = useCallback((targetGroupColumns: IGroupColumn<unknown>[]) => {
		setTargetGroupColumns(targetGroupColumns)
		groupsManager.targetGroupColumns = targetGroupColumns
	}, [groupsManager])
	
	return (
		<SetTargetGroupColumnsContextSetter.Provider
			value={onSetTargetGroupColumns}
		>
			<TargetGroupColumnsContextValue.Provider
				value={targetGroupColumns}
			>
				{children}
			</TargetGroupColumnsContextValue.Provider>
		</SetTargetGroupColumnsContextSetter.Provider>
	)
}

