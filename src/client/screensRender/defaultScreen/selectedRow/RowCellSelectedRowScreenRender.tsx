import React from 'react';
import {RowCellSelectedRowRenderView} from "@screens/render/interfaces/rowCellSelectedRowRender";
import {CellViewComponent} from "@client/ui/tableView/CellViewComponent";
import {useScreenRender} from '@client/publicHooks/useScreenRender';

export const RowCellSelectedRowScreenRender: RowCellSelectedRowRenderView<any> = ({
																					  row,
																					  rowIndex,
																				  }) => {
	
	const screenRender = useScreenRender()
	
	return (
		<CellViewComponent>
			<screenRender.CheckboxSelectedRowRender
				row={row}
				rowIndex={rowIndex}
			/>
		</CellViewComponent>
	);
};

