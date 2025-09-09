import {IGroupColumn} from "@columns/interfaces/groupColumn";

type GetValueCb<Row, > = (row: Row) => string | number

export class GroupColumn<Row> implements IGroupColumn<Row> {
	
	public name: string = ''
	
	private getValueCb: GetValueCb<Row>
	
	constructor(
		public readonly key:string,
		getValueCb: GetValueCb<Row>
	) {
		this.getValueCb = getValueCb
	}
	
	public setName(name: string): this {
		this.name = name
		return this
	}
	
	public getGroupValue(row: Row): string | number {
		return this.getValueCb(row)
	}
}