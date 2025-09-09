export interface IPageableManager {
	page: number
	perPage: number
	perPageOptions: number[]
	
	setPage(page: number): this
	
	setPerPage(perPage: number): this
	
	setPerPageOptions(perPageOptions: number[]): this
}