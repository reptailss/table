import React, {ReactNode, useMemo} from 'react'
import {FilteredRowsContextValue} from "@client/context";
import {RowsFilter} from "@row/builders/RowsFilter";
import {useSearchValue} from '@client/publicHooks/useSearchValue';
import {useSortable} from '@client/publicHooks/useSortable';
import {useRows} from "@client/publicHooks/useRows";
import {useSearchFields} from "@client/publicHooks/useSearchFields";

export const FilteredRowsProvider = ({
										 children,
									 }: {
	children: ReactNode
}) => {
	const rows = useRows()
	const searchValue = useSearchValue()
	const sortable = useSortable()
	const searchFields = useSearchFields()
	
	const filteredRows = useMemo(() => {
		return RowsFilter.filter({
			rows,
			direction: sortable.direction,
			searchFields,
			searchValue,
			sortableValue: sortable.sortableValue,
		})
	}, [
		rows,
		sortable.direction,
		searchFields,
		searchValue,
		sortable.sortableValue,
	])
	
	return (
		<FilteredRowsContextValue.Provider
			value={filteredRows}
		>
			{children}
		</FilteredRowsContextValue.Provider>
	
	)
}

