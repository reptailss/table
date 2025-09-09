import React from 'react';
import {RowCellSelectedRowRenderView} from "@screens/render/interfaces/rowCellSelectedRowRender";
import {CellViewComponent} from "@client/ui/tableView/CellViewComponent";
import {useScreenRender} from '@client/publicHooks/useScreenRender';
import Stack from '@mui/material/Stack';

export const RowCellSelectedRowDocsScreenRender: RowCellSelectedRowRenderView<any> = ({
																							row,
																							rowIndex,
																						}) => {
	
	const screenRender = useScreenRender()
	return (
		<CellViewComponent>
			
			<Stack
				gap={1}
				direction={'row'}
			>
				<screenRender.CheckboxSelectedRowRender
					row={row}
					rowIndex={rowIndex}
				/>
				
				<screenRender.RowDocsBtnRender
					row={row}
					rowIndex={rowIndex}
				/>
			</Stack>
		</CellViewComponent>
	);
};

