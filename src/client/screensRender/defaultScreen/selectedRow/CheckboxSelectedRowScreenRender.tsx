import React from 'react';
import {CheckboxSelectedRowRenderView} from "@screens/render/interfaces/checkboxSelectedRowRender";
import {Checkbox} from '@mui/material'
import {useSelectedRows} from "@client/publicHooks/useSelectedRows";

export const CheckboxSelectedRowScreenRender: CheckboxSelectedRowRenderView<any> = ({
																						row,
																					}) => {
	
	const selectedRows = useSelectedRows()
	return (
		<Checkbox
			defaultChecked={selectedRows.isSelectRow(row)}
			onChange={(event, checked) => {
				if (checked) {
					selectedRows.selectRow(row);
				} else {
					selectedRows.unselectRow(row);
				}
			}}
		/>
	);
};

