import {useContext} from "react";
import {SelectedGroupsContextValue} from "@client/context";

export function useSelectedGroups(): {
	isSelectGroup: (groupKey: string) => boolean
	selectGroup: (groupKey: string) => void
	unselectGroup: (groupKey: string) => void
	selectAllGroups: () => void
	deselectAllGroups: () => void
} {
	return useContext(SelectedGroupsContextValue)
}