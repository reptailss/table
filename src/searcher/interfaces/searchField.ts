export interface ISearchField <Row>{
	cb: ((row: Row) => string)
	
}