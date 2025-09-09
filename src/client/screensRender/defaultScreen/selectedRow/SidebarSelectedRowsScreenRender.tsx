import React from 'react';
import {SidebarSelectedRowsRenderView} from "@screens/render/interfaces/sidebarSelectedRowsRender";
import Stack from "@mui/material/Stack";
import {Button, Divider} from "@mui/material";
import {SxStyles} from "@sx";
import {useSelectedRows} from "@client/publicHooks/useSelectedRows";
import {useTranslate} from "@client/publicHooks/useTranslate";


const sx: SxStyles = {
	btn: {
		textTransform: 'initial'
	},
	divider: {
		marginBottom: '8px',
	}
}
export const SidebarSelectedRowsScreenRender: SidebarSelectedRowsRenderView = () => {
	
	const selectedRows = useSelectedRows()
	const translate = useTranslate()
	
	return (
		<Stack
			gap={1}
		>
			<Divider
				sx={sx.divider}
			/>
			
			<Button
				variant={'outlined'}
				onClick={selectedRows.selectAllRows}
				sx={sx.btn}
			>
				{translate('selectAllRows')}
			</Button>
			
			<Button
				variant={'outlined'}
				onClick={selectedRows.deselectAllRows}
				sx={sx.btn}
			>
				{translate('deselectAllRows')}
			</Button>
		</Stack>
	);
};

