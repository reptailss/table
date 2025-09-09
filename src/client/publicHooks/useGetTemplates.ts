import {useCallback, useState} from "react";
import {useTemplatesProvider} from "@client/templates/hooks/useTemplatesProvider";
import {useTableContext} from "@client/publicHooks/useTableContext";
import {useTableKey} from "@client/publicHooks/useTableKey";
import {useAppContext} from "@client/publicHooks/useAppContext";
import {useShowError} from "@client/publicHooks/useShowError";

export function useGetTemplates<Template>(): {
	getTemplates: () => Promise<{
		templates: Template[]
		error: boolean
	}>
	templates: Template[]
	isLoading: boolean
} {
	const [isLoading, setIsLoading] = useState(false)
	const [templates, setTemplates] = useState<Template[]>([])
	
	const templateProvider = useTemplatesProvider()
	const tableContext = useTableContext()
	const tableKey = useTableKey()
	const appContext = useAppContext()
	const showError = useShowError()
	
	const getTemplates = useCallback(async () => {
		
		if (!templateProvider) {
			showError('Not found provider')
			return {
				templates: [],
				error: true
			}
		}
		try {
			setIsLoading(true)
			const res = await templateProvider.getTemplates({
				templateType: null,
				tableContext,
				tableKey,
				targetGroupKeys: [],
				appContext
			})
			setTemplates(res as Template[])
			setIsLoading(false)
			
			return {
				templates: res as Template[],
				error: false
			}
		} catch (error) {
			console.error(error)
			showError(error)
			setTemplates([])
			setIsLoading(false)
			return {
				templates: [],
				error: true
			}
		}
	}, [
		tableContext,
		tableKey,
		appContext
	])
	
	return {
		templates,
		isLoading,
		getTemplates,
	}
}