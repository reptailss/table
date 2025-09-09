import React, {useMemo} from 'react'
import {TableViewComponent} from '@client/ui/tableView/TableViewComponent';
import {ContainerTableViewComponent} from "@client/ui/tableView/ContainerTableViewComponent";
import {BodyViewComponent} from "@client/ui/tableView/BodyViewComponent";
import {Box} from "@mui/material";
import sx from './sx'
import {useScreenRender} from "@client/publicHooks/useScreenRender";
import {usePage} from '@client/publicHooks/usePage';
import {useTargetGroupColumns} from "@client/publicHooks/useTargetGroupColumns";
import {useSetPage} from "@client/publicHooks/useSetPage";
import {usePageableRows} from "@client/publicHooks/usePageableRows";
import {OperationValues} from "@operations/types/operationValues";
import {OperationValuesBuilder} from "@operations/builder/OperationValuesBuilder";
import {useRowColumns} from "@client/publicHooks/useRowColumns";
import {useRowsActionColumns} from "@client/publicHooks/useRowsActionColumns";
import {useRowCustomColumns} from "@client/publicHooks/useRowCustomColumns";

export const WorkspaceScreenRender = () => {
	
	const screenRender = useScreenRender()
	const page = usePage()
	const setPage = useSetPage()
	const targetGroupColumns = useTargetGroupColumns()
	const pageable = usePageableRows()
	const rowsColumns = useRowColumns()
	const rowsActionColumns = useRowsActionColumns()
	const rowCustomColumns = useRowCustomColumns()
	const isGroupMode = useMemo(() => {
		return targetGroupColumns.length >= 1
	}, [targetGroupColumns])
	
	const rowsOperationValues: OperationValues = useMemo(() => {
		return OperationValuesBuilder.buildOperationValues({
			rowsColumns: [
				...rowsColumns,
				...rowCustomColumns
			],
			rows: pageable.pageableRows,
		})
	}, [rowsColumns, pageable.pageableRows, rowCustomColumns])
	
	return (
		<ContainerTableViewComponent>
			<TableViewComponent>
				<screenRender.HeadRender/>
				
				<BodyViewComponent>
					<screenRender.RowsOperationsValuesRender
						values={rowsOperationValues}
						hasEmptyCell={rowsActionColumns.length >= 1}
						operationKey={'root'}
					/>
					
					{!isGroupMode ? <screenRender.RowsRender/> : <screenRender.GroupsRender/>}
				</BodyViewComponent>
			</TableViewComponent>
			
			{!isGroupMode && <Box
                sx={sx.pagination}
            >
                <screenRender.PaginationRender
                    page={page}
                    totalPage={pageable.totalPage}
                    setPage={setPage}
                />
            </Box>}
		
		</ContainerTableViewComponent>
	
	)
}

