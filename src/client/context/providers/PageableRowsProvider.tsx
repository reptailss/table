import React, {ReactNode} from 'react'
import {PageableRowsContextValue} from "@client/context";
import {useFilteredRows} from "@client/publicHooks/useFilteredRows";
import {usePagination} from "@client/pagination/hooks/usePagination";
import {usePage} from "@client/publicHooks/usePage";
import {usePerPage} from '@client/publicHooks/usePerPage';


export const PageableRowsProvider = ({
										 children
									 }: {
	children: ReactNode
}) => {
	
	
	const rows = useFilteredRows()
	const page = usePage()
	const perPage = usePerPage()
	const result = usePagination({
		page,
		perPage,
		rows
	})
	
	
	return (
		<PageableRowsContextValue.Provider
			value={result}
		>
			{children}
		</PageableRowsContextValue.Provider>
	
	)
}

