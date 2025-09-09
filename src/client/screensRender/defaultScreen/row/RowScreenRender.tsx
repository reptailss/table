import React from 'react';
import {RowRenderView} from "@screens/render/interfaces/rowRender";
import {RowViewComponent} from "@client/ui/tableView/RowViewComponent";
import {useScreenRender} from '@client/publicHooks/useScreenRender';
import {useRowColumns} from "@client/publicHooks/useRowColumns";
import {useRowsActionColumns} from '@client/publicHooks/useRowsActionColumns';
import {useRowCustomColumns} from "@client/publicHooks/useRowCustomColumns";

export const RowScreenRender: RowRenderView<any> = ({
														row,
														rowIndex,
													}) => {
	const screenRender = useScreenRender()
	const rowsColumns = useRowColumns()
	const rowCustomColumns = useRowCustomColumns()
	const rowsActionColumns = useRowsActionColumns()
	return (
		<RowViewComponent>
			<screenRender.RowCellSelectedRowRender
				row={row}
				rowIndex={rowIndex}
			/>
			
			{rowsColumns.map((column, index) => {
				return (
					<screenRender.RowCellRender
						row={row}
						rowIndex={rowIndex}
						key={index}
						rowColumnIndex={index}
						rowColumn={column}
					/>
				)
			})}
			
			{rowCustomColumns.length >= 1 && rowCustomColumns.map((column, index) => {
				return (
					<screenRender.RowCustomCellRender
						row={row}
						rowIndex={rowIndex}
						key={rowsColumns.length + index}
						rowColumnIndex={rowsColumns.length + index}
						rowColumn={column}
					/>
				)
			})}
			
			{rowsActionColumns.length >= 1 && rowsActionColumns.map((column, index) => {
				return (
					<screenRender.ActionRowCellRender
						row={row}
						rowIndex={rowIndex}
						key={index}
						rowActionColumn={column}
						rowActionColumnIndex={index}
					/>
				)
			})}
		</RowViewComponent>
	);
};
