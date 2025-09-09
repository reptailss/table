import React from 'react';
import {CellViewComponent} from "@client/ui/tableView/CellViewComponent";
import {RowCustomCellRenderView} from "@screens/render/interfaces/rowCellRender";
import {useTranslate} from "@client/publicHooks/useTranslate";
import {useScreenRender} from "@client/publicHooks/useScreenRender";


export const RowCustomCellScreenRender: RowCustomCellRenderView<any> = ({
																			row,
																			rowIndex,
																			rowColumn,
																			rowColumnIndex,
																		}) => {
	
	const translate = useTranslate()
	const screenRender = useScreenRender()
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
				{
					!!rowColumn.meta.isStaticCustomColumn && <screenRender.RowCellEditStaticValueRender
                        row={row}
                        rowIndex={rowIndex}
                        rowColumn={rowColumn}
                        rowColumnIndex={rowColumnIndex}
                    />
				}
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

