import {IGroupsManager} from "@groupsManager/interfaces/groupsManager";
import {IGroupColumn} from "@columns/interfaces/groupColumn";

export class GroupsManager<Row> implements IGroupsManager<Row> {
	public targetGroupColumns: IGroupColumn<Row>[] = []
	
	public setTargetGroupColumns(targetGroupColumns: IGroupColumn<Row>[]): this {
		this.targetGroupColumns = targetGroupColumns;
		return this
	}
}