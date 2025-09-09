import {ReactNode, useContext} from "react";
import {SlotSidebarContextValue} from "@client/context";

export function useSlotSidebar(): ReactNode {
	return useContext(SlotSidebarContextValue)
}