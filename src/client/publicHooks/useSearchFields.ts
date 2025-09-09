import {useContext} from 'react'
import {SearchFieldsContextValue, SortableContextValue} from '@client/context'
import {ISearchField} from "@searcher/interfaces/searchField";

export function useSearchFields<Row>():ISearchField<Row>[] {
	return useContext(SearchFieldsContextValue)
}