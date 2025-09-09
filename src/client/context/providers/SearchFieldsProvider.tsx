import React, {ReactNode} from 'react'
import {SearchFieldsContextValue} from "@client/context";
import {ISearchField} from "@searcher/interfaces/searchField";

export const SearchFieldsProvider = ({children, searchFields}: {
	children: ReactNode
	searchFields: ISearchField<any>[]
}) => {
	
	return (
		<SearchFieldsContextValue.Provider
			value={searchFields}
		>
			{children}
		</SearchFieldsContextValue.Provider>
	
	)
}

