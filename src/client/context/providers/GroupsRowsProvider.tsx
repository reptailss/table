import React, {ReactNode, useMemo} from 'react'
import {GroupRowsContextValue} from "@client/context";
import {useFilteredRows} from "@client/publicHooks/useFilteredRows";
import {GroupRowsBuilder} from "@groupsManager/builders/GroupRowsBuilder";
import {useTargetGroupColumns} from "@client/publicHooks/useTargetGroupColumns";


export const GroupsRowsProvider = ({
									   children
								   }: {
	children: ReactNode
}) => {
	
	const rows = useFilteredRows()
	const groupColumn = useTargetGroupColumns()
	
	const groupRows = useMemo(() => {
		return GroupRowsBuilder.buildGroupRows(rows, groupColumn);
	}, [rows, groupColumn])
	
	return (
		<GroupRowsContextValue.Provider
			value={groupRows}
		>
			{children}
		</GroupRowsContextValue.Provider>
	
	)
}

