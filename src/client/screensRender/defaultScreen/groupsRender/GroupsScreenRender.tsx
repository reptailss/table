import React from 'react';
import {GroupsRenderView} from "@screens/render/interfaces/groupsRender";
import {useGroupRows} from "@client/publicHooks/useGroupRows";
import {useScreenRender} from "@client/publicHooks/useScreenRender";

export const GroupsScreenRender: GroupsRenderView = () => {
	
	const groupRows = useGroupRows()
	const screenRender = useScreenRender()
	
	return (
		groupRows.map((groupRow, index) => {
			return (
				<screenRender.GroupRender
					groupRow={groupRow}
					groupRowIndex={index}
					key={groupRow.groupKey}
				/>
			)
		})
	);
};

