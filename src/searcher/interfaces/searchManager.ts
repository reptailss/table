import {ISearchField} from "@searcher/interfaces/searchField";

export interface ISearchManager<Row> {
	searchValue: string
	searchFields: ISearchField<Row>[]
	
	setSearchValue(value: string): void
	
	addSearchField(field: ISearchField<Row>): this
}