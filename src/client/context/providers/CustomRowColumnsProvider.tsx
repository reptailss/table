import React, {ReactNode, useState} from 'react'
import {CustomRowColumnsContextSetter, CustomRowColumnsContextValue} from "@client/context";
import {IRowColumn} from "@columns/interfaces/rowColumn";

export const CustomRowColumnsProvider = ({children}: {
	children: ReactNode
}) => {
	
	const [customColumns, setCustomColumns] = useState<IRowColumn<any, any>[]>([]);
	
	return (
		<CustomRowColumnsContextSetter.Provider
			value={setCustomColumns}
		>
			<CustomRowColumnsContextValue.Provider
				value={customColumns}
			>
				{children}
			</CustomRowColumnsContextValue.Provider>
		</CustomRowColumnsContextSetter.Provider>
	
	
	)
}

