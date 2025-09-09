import {IGroupColumn} from "@columns/interfaces/groupColumn";

export interface IGroupsManager<Row>{
	
	targetGroupColumns:IGroupColumn<Row>[]
	
	setTargetGroupColumns(targetGroupColumns: IGroupColumn<Row>[]): this
}