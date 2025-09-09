export interface ISelectedGroupsManager {
	isSelectGroup(groupKey: string): boolean
	
	selectGroup(groupKey: string): this
	
	unselectGroup(groupKey: string): this
	
	selectAllGroups(groupKeys: string[]): this
	
	deselectAllGroups(groupKeys: string[]): this
	
	rerenderGroups(): this
}