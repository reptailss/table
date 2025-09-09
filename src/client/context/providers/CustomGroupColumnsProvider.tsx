import React, {ReactNode, useState} from 'react'
import {CustomGroupColumnsContextSetter, CustomGroupColumnsContextValue} from "@client/context";
import {IGroupColumn} from "@columns/interfaces/groupColumn";

export const CustomGroupColumnsProvider = ({children}: {
	children: ReactNode
}) => {
	
	const [customColumns, setCustomColumns] = useState<IGroupColumn<any>[]>([]);
	return (
		<CustomGroupColumnsContextSetter.Provider
			value={setCustomColumns}
		>
			<CustomGroupColumnsContextValue.Provider
				value={customColumns}
			>
				{children}
			</CustomGroupColumnsContextValue.Provider>
		</CustomGroupColumnsContextSetter.Provider>
	
	
	)
}

