import React, {ReactNode, useCallback, useLayoutEffect, useMemo, useRef} from 'react'
import {SelectedGroupsContextValue} from "@client/context";
import {ISelectedGroupsManager} from "@selectedGroups/interfaces/selectedGroupsManager";
import {useGroupRows} from "@client/publicHooks/useGroupRows";
import {useRerenderTable} from "@client/publicHooks/useRerenderTable";

export const SelectedGroupsProvider = ({
										   children,
										   selectedGroupsManager
									   }: {
	children: ReactNode
	selectedGroupsManager: ISelectedGroupsManager,
}) => {
	
	const originalRef = useRef<any>(null)
	const groupRows = useGroupRows()
	const rerenderTable = useRerenderTable()
	
	const isSelectGroup = useCallback((groupKey: string) => {
		return selectedGroupsManager.isSelectGroup.call(selectedGroupsManager, groupKey)
	}, [selectedGroupsManager])
	
	const selectGroup = useCallback((groupKey: string) => {
		selectedGroupsManager.selectGroup.call(selectedGroupsManager, groupKey)
	}, [selectedGroupsManager])
	
	const unselectGroup = useCallback((groupKey: string) => {
		selectedGroupsManager.unselectGroup.call(selectedGroupsManager, groupKey)
	}, [selectedGroupsManager])
	
	const selectAllGroups = useCallback(() => {
		selectedGroupsManager.selectAllGroups.call(selectedGroupsManager, groupRows.map((group) => group.groupKey))
		rerenderTable()
	}, [selectedGroupsManager, groupRows])
	
	const deselectAllGroups = useCallback(() => {
		selectedGroupsManager.deselectAllGroups.call(selectedGroupsManager, groupRows.map((group) => group.groupKey))
		rerenderTable()
	}, [selectedGroupsManager, groupRows])
	
	useLayoutEffect(() => {
		originalRef.current = selectedGroupsManager.rerenderGroups.bind(selectedGroupsManager);
		selectedGroupsManager.rerenderGroups = (...args) => {
			const res = originalRef.current.apply(selectedGroupsManager, args);
			rerenderTable()
			return res
		}
		
		return () => {
			selectedGroupsManager.rerenderGroups = originalRef.current
		}
	}, [selectedGroupsManager]);
	
	const value = useMemo(() => {
		return {
			isSelectGroup,
			selectGroup,
			unselectGroup,
			selectAllGroups,
			deselectAllGroups,
		}
	}, [
		isSelectGroup,
		selectGroup,
		unselectGroup,
		selectAllGroups,
		deselectAllGroups,
	])
	
	return (
		<SelectedGroupsContextValue.Provider
			value={value}
		>
			{children}
		</SelectedGroupsContextValue.Provider>
	
	)
}

