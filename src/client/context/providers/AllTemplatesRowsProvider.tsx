import React, {ReactNode, useCallback, useState} from 'react'
import {AllTemplatesRowsContextValue, GetAllTemplatesRowsContextValue} from "@client/context";
import {Spinner} from '@client/ui/spinner/Spinner';
import {ITemplateRow} from "@client/templates/types/templateRow";
import {useTemplatesProvider} from "@client/templates/hooks/useTemplatesProvider";
import {useTableContext} from "@client/publicHooks/useTableContext";
import {useTableKey} from "@client/publicHooks/useTableKey";
import {useAppContext} from "@client/publicHooks/useAppContext";
import {useShowError} from "@client/publicHooks/useShowError";


function useGetTemplateRows(): {
	getTemplates: () => Promise<ITemplateRow<any>[]>
	templateRows: ITemplateRow<any>[]
	isLoading: boolean
} {
	const [isLoading, setIsLoading] = useState(false)
	const [templateRows, setTemplateRows] = useState<ITemplateRow<any>[]>([])
	
	const templateProvider = useTemplatesProvider()
	const tableContext = useTableContext()
	const tableKey = useTableKey()
	const appContext = useAppContext()
	const showError = useShowError()
	const getTemplates = useCallback(async () => {
		try {
			setIsLoading(true)
			const res = await templateProvider.getTemplates({
				templateType: null,
				tableContext,
				tableKey,
				targetGroupKeys: [],
				appContext
			})
			const templateRows: ITemplateRow<any>[] = res.map((template) => {
				return {
					template,
					name: templateProvider.getNameFromTemplate({
						template,
						tableKey,
						tableContext,
						appContext,
					}),
					description: templateProvider.getDescriptionFromTemplate({
						template,
						tableKey,
						tableContext,
						appContext,
					}),
					key: templateProvider.getKeyFromTemplate({
						template,
						tableKey,
						tableContext,
						appContext,
					}),
					templateType: templateProvider.getTemplateTypeFromTemplate({
						template,
						tableKey,
						tableContext,
						appContext,
					}),
					groupKeys: templateProvider.getGroupKeysFromTemplate({
						template,
						tableKey,
						tableContext,
						appContext,
					})
				}
			})
			setTemplateRows(templateRows)
			setIsLoading(false)
			
			return templateRows
		} catch (error) {
			console.error(error)
			showError(error)
			setTemplateRows([])
			setIsLoading(false)
			return []
		}
	}, [
		tableContext,
		tableKey,
		appContext
	])
	
	return {
		templateRows,
		isLoading,
		getTemplates,
	}
}

export const AllTemplatesRowsProvider = ({children}: {
	children: ReactNode
}) => {
	
	const {
		getTemplates,
		templateRows,
		isLoading
	} = useGetTemplateRows()
	
	return (
		<>
			{isLoading && <Spinner variant={'overlay'}/>}
			<GetAllTemplatesRowsContextValue.Provider
				value={getTemplates}
			>
				<AllTemplatesRowsContextValue.Provider
					value={templateRows}
				>
					{children}
				</AllTemplatesRowsContextValue.Provider>
			</GetAllTemplatesRowsContextValue.Provider>
		</>
	
	
	)
}

