import {useCallback, useState} from "react";
import {useTemplatesProvider} from "@client/templates/hooks/useTemplatesProvider";
import {useTableContext} from "@client/publicHooks/useTableContext";
import {useTableKey} from "@client/publicHooks/useTableKey";
import {useAppContext} from "@client/publicHooks/useAppContext";
import {useShowError} from "@client/publicHooks/useShowError";
import {useSetTemplates} from "@client/publicHooks/useSetTemplates";

export function useDeleteTemplate<Template>(): {
	deleteTemplate: (template: Template) => Promise<{
		error: boolean
	}>
	isPending: boolean
} {
	const [isPending, setIsPending] = useState(false)
	
	const showError = useShowError()
	const templateProvider = useTemplatesProvider()
	const tableContext = useTableContext()
	const tableKey = useTableKey()
	const appContext = useAppContext()
	const setTemplates = useSetTemplates()
	
	const deleteTemplate = useCallback(async (template: Template) => {
		if (!templateProvider) {
			showError('Not found provider')
			return {
				error: true,
			}
		}
		try {
			setIsPending(true)
			await templateProvider.deleteTemplate({
				tableContext,
				tableKey,
				template,
				appContext,
			})
			await setTemplates()
			setIsPending(false)
			return {
				error: false,
			}
		} catch (error) {
			showError(error)
			console.error(error)
			setIsPending(false)
			return {
				error: true,
			}
		}
	}, [
		tableContext,
		tableKey,
		appContext,
		setTemplates,
	])
	
	return {
		isPending,
		deleteTemplate,
	}
}