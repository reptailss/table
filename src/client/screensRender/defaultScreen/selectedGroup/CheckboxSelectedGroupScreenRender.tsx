import React from 'react';
import {Checkbox} from '@mui/material'
import {CheckboxSelectedGroupRenderView} from "@screens/render/interfaces/checkboxSelectedGroupRender";
import {useSelectedGroups} from "@client/publicHooks/useSelectedGroups";


export const CheckboxSelectedGroupScreenRender: CheckboxSelectedGroupRenderView<any> = ({
																								groupRow,
																							}) => {
	
	const  selectedGroups =  useSelectedGroups()
	return (
		<Checkbox
			defaultChecked={selectedGroups.isSelectGroup(groupRow.groupKey)}
			onChange={(event, checked) => {
				if (checked) {
					selectedGroups.selectGroup(groupRow.groupKey);
				} else {
					selectedGroups.unselectGroup(groupRow.groupKey);
				}
			}}
		/>
	);
};

