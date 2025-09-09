import React from 'react';
import {CellViewComponent} from "@client/ui/tableView/CellViewComponent";
import {RowCellRenderView} from "@screens/render/interfaces/rowCellRender";
import {useTranslate} from "@client/publicHooks/useTranslate";


export const RowCellScreenRender: RowCellRenderView<any> = ({
																row,
																rowIndex,
																rowColumn,
																rowColumnIndex,
															}) => {
	
	const translate = useTranslate()
	
	if (rowColumn.RowCellRender) {
		return (
			<rowColumn.RowCellRender
				row={row}
				rowIndex={rowIndex}
				rowColumn={rowColumn}
				rowColumnIndex={rowColumnIndex}
			/>
		)
	}
	if (rowColumn.rowCellField.render.ValueRender) {
		return (
			<CellViewComponent
				key={rowColumnIndex}
				sx={rowColumn.rowCellRenderDynamicStyleCb ? rowColumn.rowCellRenderDynamicStyleCb(row) : undefined}
			>
				<rowColumn.rowCellField.render.ValueRender
					field={rowColumn.rowCellField}
					value={rowColumn.getRowCellValue(row)}
					renderConfig={rowColumn.rowCellField.render.valueRenderConfig}
					translate={translate}
				/>
			</CellViewComponent>
		);
	}
	return (
		<CellViewComponent
			key={rowColumnIndex}
			sx={rowColumn.rowCellRenderDynamicStyleCb ? rowColumn.rowCellRenderDynamicStyleCb(row) : undefined}
		>
			{rowColumn.getRowCellValue(row)}
		</CellViewComponent>
	);
};

