import React, {ReactNode, useMemo} from 'react'
import {FilteredRowsOperationValuesContextValue} from "@client/context";
import {OperationValues} from "@operations/types/operationValues";
import {OperationValuesBuilder} from "@operations/builder/OperationValuesBuilder";
import {useFilteredRows} from "@client/publicHooks/useFilteredRows";
import {useRowColumns} from '@client/publicHooks/useRowColumns';
import {useRowCustomColumns} from "@client/publicHooks/useRowCustomColumns";

export const FilteredRowsOperationValuesProvider = ({
														children
													}: {
	children: ReactNode
}) => {
	const rows = useFilteredRows()
	const rowsColumns = useRowColumns()
	const rowCustomColumns = useRowCustomColumns()
	
	const filteredRowsOperationValues: OperationValues = useMemo(() => {
		return OperationValuesBuilder.buildOperationValues({
			rowsColumns: [
				...rowsColumns,
				...rowCustomColumns
			],
			rows,
		})
	}, [rows, rowsColumns, rowCustomColumns])
	
	return (
		<FilteredRowsOperationValuesContextValue.Provider
			value={filteredRowsOperationValues}
		>
			{children}
		</FilteredRowsOperationValuesContextValue.Provider>
	
	)
}

