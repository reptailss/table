import {ISearchField} from "@searcher/interfaces/searchField";

export class SearchField<Row> implements ISearchField<Row> {
	
	constructor(public readonly cb: ((row: Row) => string)) {
	}
	
}