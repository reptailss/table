import React, {ReactNode, useState} from 'react'
import {HeadCustomRowColumnsContextSetter, HeadCustomRowColumnsContextValue} from "@client/context";
import {IHeadColumn} from "@columns/interfaces/headColumn";

export const CustomHeadColumnsProvider = ({children}: {
	children: ReactNode
}) => {
	
	const [customColumns, setCustomColumns] = useState<IHeadColumn<any>[]>([]);
	return (
		<HeadCustomRowColumnsContextSetter.Provider
			value={setCustomColumns}
		>
			<HeadCustomRowColumnsContextValue.Provider
				value={customColumns}
			>
				{children}
			</HeadCustomRowColumnsContextValue.Provider>
		</HeadCustomRowColumnsContextSetter.Provider>
	
	
	)
}

