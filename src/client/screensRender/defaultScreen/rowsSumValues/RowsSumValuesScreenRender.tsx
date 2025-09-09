import React from 'react';
import {RowViewComponent} from "@client/ui/tableView/RowViewComponent";
import {RowsSumValuesRenderView} from "@screens/render/interfaces/rowsSumValuesRender";
import {CellViewComponent} from "@client/ui/tableView/CellViewComponent";
import sx from './sx'
import {useScreenRender} from "@client/publicHooks/useScreenRender";
import {useTranslate} from "@client/publicHooks/useTranslate";
import {useRowColumns} from "@client/publicHooks/useRowColumns";
import {useRowCustomColumns} from "@client/publicHooks/useRowCustomColumns";

export const RowsSumValuesScreenRender: RowsSumValuesRenderView = ({
																			 values,
																			 hasEmptyCell,
																		 }) => {
	const screenRender = useScreenRender()
	const translate = useTranslate()
	const rowsColumns = useRowColumns()
	const rowCustomColumns = useRowCustomColumns()
	
	
	return (
		<>
			<RowViewComponent
				sx={sx.row}
			>
				<screenRender.OperationCellSelectedRowRender
					operationType={'sum'}
				/>
				
				<CellViewComponent
					colSpan={'100%'}
					sx={sx.total}
				>
					{translate('sum')} :
				</CellViewComponent>
			</RowViewComponent>
			
			<RowViewComponent
				sx={sx.row}
			>
				<screenRender.OperationCellSelectedRowRender
					operationType={'min'}
				/>
				{rowsColumns.map((column, index) => {
					if (!(column.key in values)) {
						return (
							<CellViewComponent
								key={column.key}
							>
								---
							</CellViewComponent>
						)
					}
					return (
						<CellViewComponent
							key={column.key}
						>
							{values[column.key]}
						</CellViewComponent>
					)
				})}
				{rowCustomColumns.map((column, index) => {
					if (!(column.key in values)) {
						return (
							<CellViewComponent
								key={column.key}
							>
								---
							</CellViewComponent>
						)
					}
					return (
						<CellViewComponent
							key={column.key}
						>
							{values[column.key]}
						</CellViewComponent>
					)
				})}
				{hasEmptyCell && <CellViewComponent
                    key={'emptyCell'}
                    colSpan={'100%'}
                >

                </CellViewComponent>}
			
			</RowViewComponent>
		</>
	);
};
