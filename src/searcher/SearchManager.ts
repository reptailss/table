import {ISearchManager} from "@searcher/interfaces/searchManager";
import {ISearchField} from "@searcher/interfaces/searchField";

export class SearchManager<Row> implements ISearchManager<Row> {
	public searchValue: string = ''
	public searchFields: ISearchField<Row>[] = []
	
	public setSearchValue(value: string) {
		this.searchValue = value
		return this
	}
	
	public addSearchField(field: ISearchField<Row>): this {
		this.searchFields.push(field)
		return this
	}
}