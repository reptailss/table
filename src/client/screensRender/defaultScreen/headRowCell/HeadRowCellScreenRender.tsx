import React from 'react';
import {HeadRowCellRenderView} from "@screens/render/interfaces/headRowCellRender";
import {CellViewComponent} from "@client/ui/tableView/CellViewComponent";
import Stack from '@mui/material/Stack';
import {useTranslate} from '@client/publicHooks/useTranslate';
import {useScreenRender} from "@client/publicHooks/useScreenRender";

export const HeadRowCellScreenRender: HeadRowCellRenderView<any> = ({
																			  headColumn,
																			  headColumnIndex,
																		  }) => {
	
	const translate = useTranslate()
	const screenRender = useScreenRender()
	
	return (
		<CellViewComponent
			colSpan={headColumn.viewHeadCellConfig.colSpan}
		>
			<Stack
				direction={'row'}
				alignItems={'center'}
				gap={2}
			>
				{translate(headColumn.name)}
				
				<screenRender.HeadSortableValueRender
					headColumnIndex={headColumnIndex}
					headColumn={headColumn}
				/>
			</Stack>
		</CellViewComponent>
	);
};

