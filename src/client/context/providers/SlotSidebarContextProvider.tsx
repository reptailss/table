import React, {ReactNode} from 'react'
import {SlotSidebarContextValue} from "@client/context";

export const SlotSidebarContextProvider = ({
											   children,
											   slotSidebar
										   }: {
	children: ReactNode
	slotSidebar?: ReactNode
}) => {
	
	return (
		<SlotSidebarContextValue.Provider
			value={slotSidebar}
		>
			{children}
		</SlotSidebarContextValue.Provider>
	)
}

