import React, {ReactNode, useState} from 'react'
import {TargetRowsTemplateContextSetter, TargetRowsTemplateContextValue} from "@client/context";
import {ITemplateRow} from "@client/templates/types/templateRow";

export const TargetRowsTemplateProvider = ({children}: {
	children: ReactNode
}) => {
	
	const [targetRowsTemplate, setTargetRowsTemplate] = useState<ITemplateRow<any> | null>(null);
	
	return (
		<TargetRowsTemplateContextSetter.Provider
			value={setTargetRowsTemplate}
		>
			<TargetRowsTemplateContextValue.Provider
				value={targetRowsTemplate}
			>
				{children}
			</TargetRowsTemplateContextValue.Provider>
		</TargetRowsTemplateContextSetter.Provider>
	
	
	)
}

