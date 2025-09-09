import React from 'react';
import Stack from "@mui/material/Stack";
import {Button, Divider} from "@mui/material";
import {SidebarSelectedGroupsRenderView} from "@screens/render/interfaces/sidebarSelectedGroupsRender";
import {SxStyle, SxStyles} from "@sx";
import {useSelectedGroups} from "@client/publicHooks/useSelectedGroups";
import {useTranslate} from "@client/publicHooks/useTranslate";

const sx: SxStyles = {
	btn: {
		textTransform: 'initial'
	},
	divider: {
		marginBottom: '8px',
	}
}

export const SidebarSelectedGroupsScreenRender: SidebarSelectedGroupsRenderView = () => {
	
	const  selectedGroups =  useSelectedGroups()
	const  translate =  useTranslate()
	
	return (
		<Stack
			gap={1}
		>
			
			<Divider
				sx={sx.divider}
			/>
			
			<Button
				variant={'outlined'}
				onClick={selectedGroups.selectAllGroups}
				sx={sx.btn}
			>
				{translate('selectAllGroups')}
			</Button>
			
			<Button
				variant={'outlined'}
				onClick={selectedGroups.deselectAllGroups}
				sx={sx.btn}
			>
				{translate('deselectAllGroups')}
			</Button>
		</Stack>
	);
};

