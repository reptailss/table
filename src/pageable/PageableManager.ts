import {IPageableManager} from "@pageable/interfaces/pageableManager";

export class PageableManager implements IPageableManager {
	public page: number = 1
	public perPage: number = 20
	public perPageOptions: number[] = [
		10,
		20,
		50,
		100
	]
	
	public setPage(page: number): this {
		this.page = page
		return this
	}
	
	public setPerPage(perPage: number): this {
		this.perPage = perPage
		return this
	}
	
	setPerPageOptions(perPageOptions: number[]): this {
		this.perPageOptions = perPageOptions
		return this
	}
}