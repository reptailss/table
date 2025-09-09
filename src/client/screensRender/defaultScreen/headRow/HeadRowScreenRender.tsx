import React from 'react';
import {HeadRowRenderView} from "@screens/render/interfaces/headRowRender";
import {RowViewComponent} from "@client/ui/tableView/RowViewComponent";
import {useRowsActionColumns} from "@client/publicHooks/useRowsActionColumns";
import {useScreenRender} from "@client/publicHooks/useScreenRender";
import {useHeadColumns} from "@client/publicHooks/useHeadColumns";
import {useHeadCustomColumns} from "@client/publicHooks/useHeadCustomColumns";

export const HeadRowScreenRender: HeadRowRenderView = () => {
	
	const rowsActionColumns = useRowsActionColumns()
	const headColumns = useHeadColumns()
	const screenRender = useScreenRender()
	const headCustomColumns = useHeadCustomColumns()
	return (
		<RowViewComponent>
			<screenRender.HeadCellSelectedRowRender/>
			
			{headColumns.map((headColumn, index) => {
				return (
					<screenRender.HeadRowCellRender
						headColumn={headColumn}
						headColumnIndex={index}
						key={index}
					/>
				)
			})}
			{headCustomColumns?.length >= 1 && headCustomColumns.map((customColumn, index) => {
				const i = headColumns.length + index
				return (
					<screenRender.HeadRowCellRender
						headColumn={customColumn}
						headColumnIndex={i}
						key={i}
					/>
				)
			})}
			{rowsActionColumns.length >= 1 && rowsActionColumns.map((rowActionColumn, index) => {
				return (
					<screenRender.ActionHeadCellRender
						rowActionColumn={rowActionColumn}
						rowActionColumnIndex={index}
						key={index}
					/>
				)
			})}
		</RowViewComponent>
	);
};

