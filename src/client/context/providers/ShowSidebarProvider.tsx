import React, {ReactNode} from 'react'
import {ShowSidebarContextSetter, ShowSidebarContextValue} from "@client/context";

export const ShowSidebarProvider = ({children}: {
	children: ReactNode
}) => {
	
	const [showSidebar, setShowSidebar] = React.useState<boolean>(true)
	
	return (
		<ShowSidebarContextSetter.Provider
			value={setShowSidebar}
		>
			<ShowSidebarContextValue.Provider
				value={showSidebar}
			>
				{children}
			</ShowSidebarContextValue.Provider>
		</ShowSidebarContextSetter.Provider>
	
	)
}

