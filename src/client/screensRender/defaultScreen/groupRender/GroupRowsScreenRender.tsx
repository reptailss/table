import React from 'react';
import {GroupRowsRenderView} from "@screens/render/interfaces/groupRowsRender";
import {useScreenRender} from "@client/publicHooks/useScreenRender";
import {useGetRowKeyCb} from "@client/publicHooks/useGetRowKeyCb";

export const GroupRowsScreenRender: GroupRowsRenderView<any> = ({
																		  groupRow,
																		  pageableRows,
																	  }) => {
	
	const screenRender = useScreenRender()
	const getRowKeyCb = useGetRowKeyCb()
	
	return (
		pageableRows.map((row, index) => {
			return (
				<screenRender.RowRender
					row={row}
					rowIndex={index}
					key={`${getRowKeyCb(row)}-${groupRow.groupKey}`}
				/>
			)
		})
	);
};

