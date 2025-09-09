import React from 'react';
import {CellViewComponent} from "@client/ui/tableView/CellViewComponent";
import {ActionRowCellRenderView} from "@screens/render/interfaces/rowCellRender";
import {useScreenRender} from "@client/publicHooks/useScreenRender";

export const ActionRowCellScreenRender: ActionRowCellRenderView<any, any, any, any> = ({
																								 row,
																								 rowIndex,
																								 rowActionColumn,
																								 rowActionColumnIndex,
																							 }) => {
	
	const screenRender = useScreenRender()
	
	if (rowActionColumn.ActionRowCellRender) {
		return (
			<rowActionColumn.ActionRowCellRender
				row={row}
				rowIndex={rowIndex}
				rowActionColumn={rowActionColumn}
				rowActionColumnIndex={rowActionColumnIndex}
			/>
		)
	}
	
	if (rowActionColumn.ActionRowButtonsCellRender) {
		return (
			<CellViewComponent
				key={rowActionColumnIndex}
			>
				<rowActionColumn.ActionRowButtonsCellRender
					row={row}
					rowIndex={rowIndex}
					rowActionColumnIndex={rowActionColumnIndex}
					actionButtons={rowActionColumn.actionButtons}
				/>
			</CellViewComponent>
		);
	}
	return (
		<CellViewComponent
			key={rowActionColumnIndex}
		>
			<screenRender.ActionRowButtonsCellRender
				row={row}
				rowIndex={rowIndex}
				rowActionColumnIndex={rowActionColumnIndex}
				actionButtons={rowActionColumn.actionButtons}
			/>
		</CellViewComponent>
	);
};

