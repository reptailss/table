import React from 'react';
import {CellViewComponent} from "@client/ui/tableView/CellViewComponent";
import {ActionHeadCellRenderView} from "@screens/render/interfaces/actionHeadCellRender";
import { useTranslate } from '@client/publicHooks/useTranslate';

export const ActionHeadRowCellScreenRender: ActionHeadCellRenderView<any, any, any, any> = ({
																									  rowActionColumnIndex,
																									  rowActionColumn,
																								  }) => {
	
	const translate = useTranslate()
	
	if ((rowActionColumn.ActionHeadCellRender)) {
		return (
			<rowActionColumn.ActionHeadCellRender
				rowActionColumnIndex={rowActionColumnIndex}
				rowActionColumn={rowActionColumn}
			/>
		)
	}
	return (
		<CellViewComponent
			key={rowActionColumnIndex}
			align={'right'}
		>
			{translate('action')}
		</CellViewComponent>
	);
};

