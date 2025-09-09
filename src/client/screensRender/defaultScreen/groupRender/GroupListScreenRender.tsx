import React, {useMemo, useState} from 'react';
import {GroupRenderView} from "@screens/render/interfaces/groupRender";
import {IGroupRow} from "@groupsManager/interfaces/groupRow";
import {OperationValuesBuilder} from "@operations/builder/OperationValuesBuilder";
import {OperationValues} from "@operations/types/operationValues";
import {useScreenRender} from "@client/publicHooks/useScreenRender";
import {usePagination} from "@client/pagination/hooks/usePagination";
import {useRowColumns} from '@client/publicHooks/useRowColumns';
import {useRowsActionColumns} from "@client/publicHooks/useRowsActionColumns";
import {useRowCustomColumns} from "@client/publicHooks/useRowCustomColumns";

const GroupRowsRenderPagination = ({
									   groupRow,
									   groupRowIndex,
								   }: {
	groupRow: IGroupRow<any>
	groupRowIndex: number
}) => {
	
	const [page, setPage] = useState<number>(1)
	
	const {
		pageableRows,
		totalPage,
	} = usePagination({
		rows: groupRow.rows,
		page,
		perPage: 20
	})
	
	const rowsColumns = useRowColumns()
	const rowsActionColumns = useRowsActionColumns()
	const screenRender = useScreenRender()
	const rowCustomColumns = useRowCustomColumns()
	
	const rowsOperationValues: OperationValues = useMemo(() => {
		return OperationValuesBuilder.buildOperationValues({
			rowsColumns: [
				...rowsColumns,
				...rowCustomColumns
			],
			rows: groupRow.rows,
		})
	}, [rowsColumns, groupRow.rows, rowCustomColumns])
	
	return (
		<>
			<screenRender.RowsOperationsValuesRender
				values={rowsOperationValues}
				hasEmptyCell={rowsActionColumns.length >= 1}
				operationKey={groupRow.groupKey}
			/>
			
			<screenRender.GroupRowsRender
				groupRow={groupRow}
				groupRowIndex={groupRowIndex}
				pageableRows={pageableRows}
			/>
			
			
			{totalPage > 1 && <screenRender.PaginationRender
                page={page}
                totalPage={totalPage}
                setPage={setPage}
            />}
		</>
	)
}
export const GroupListScreenRender: GroupRenderView<any> = ({
																groupRow,
																groupRowIndex,
																
															}) => {
	
	const screenRender = useScreenRender()
	
	const [showRows, setShowRows] = useState<boolean>(false)
	
	return (
		<>
			<screenRender.GroupHeadRender
				groupRow={groupRow}
				groupRowIndex={groupRowIndex}
				showRows={showRows}
				setShowRows={setShowRows}
			/>
			
			{showRows && <GroupRowsRenderPagination
                groupRow={groupRow}
                groupRowIndex={groupRowIndex}
            />}
		</>
	);
};

