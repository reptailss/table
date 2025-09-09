import {ISelectedGroupsManager} from "@selectedGroups/interfaces/selectedGroupsManager";

export class SelectedGroupsManager implements ISelectedGroupsManager {
	
	private hideGroupsKeys: Record<string, boolean> = {}
	
	public isSelectGroup(groupKey: string): boolean {
		return !(groupKey in this.hideGroupsKeys)
	}
	
	public unselectGroup(groupKey: string): this {
		this.hideGroupsKeys[groupKey] = true
		return this
	}
	
	public selectGroup(groupKey: string): this {
		if (groupKey in this.hideGroupsKeys) {
			delete this.hideGroupsKeys[groupKey]
		}
		return this
	}
	
	public selectAllGroups(groupKeys: string[]): this {
		this.hideGroupsKeys = {}
		return this
	}
	
	public deselectAllGroups(groupKeys: string[]): this {
		if(groupKeys.length){
			for(const groupKey of groupKeys){
				this.unselectGroup(groupKey)
			}
		}
		return this
	}
	
	public rerenderGroups(): this {
		return this
	}
	
	
}