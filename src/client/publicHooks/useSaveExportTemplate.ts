import {useCallback, useState} from "react";
import {IExportTemplateRow} from "@client/templates/types/templateRow";
import {ClientErrorsHelper} from "@client/errors/ClientErrorsHelper";
import {useTemplatesProvider} from "@client/templates/hooks/useTemplatesProvider";
import {useTableKey} from "@client/publicHooks/useTableKey";
import {useAppContext} from "@client/publicHooks/useAppContext";
import {useTableContext} from "@client/publicHooks/useTableContext";
import {useShowError} from "@client/publicHooks/useShowError";

export function useSaveExportTemplate<Template,ExportedTemplate>(): {
	addExportTemplate: (props: {
		name: string
		description: string | null
		templates: Template[]
	}) => Promise<{
		error: boolean
	}>
	updateExportTemplate: (props: {
		name: string
		description: string | null
		templates: Template[]
		exportedTemplate: ExportedTemplate
	}) => Promise<{
		error: boolean
	}>
	isPending: boolean
} {
	const [isPending, setIsPending] = useState(false)
	
	const showError = useShowError()
	const templateProvider = useTemplatesProvider()
	const tableKey = useTableKey()
	const appContext = useAppContext()
	const tableContext = useTableContext()
	
	
	const addExportTemplate = useCallback(async ({
													 name,
													 description,
													 templates,
												 }: {
		name: string
		description: string | null
		templates: Template[]
	}) => {
		if (!templateProvider.exportProvider) {
			return {
				error:true
			}
		}
		try {
			setIsPending(true)
			await templateProvider.exportProvider.addExportedTemplate({
				tableContext,
				tableKey,
				name,
				description,
				appContext,
				templates,
			})
			setIsPending(false)
			return {
				error: false
			}
		} catch (error) {
			showError(error)
			console.error(error)
			setIsPending(false)
			return {
				error: true
			}
		}
	}, [tableContext, tableKey])
	
	
	const updateExportTemplate = useCallback(async ({
														name,
														description,
														templates,
														exportedTemplate,
													}: {
		name: string
		description: string | null
		templates: Template[]
		exportedTemplate: ExportedTemplate
	}) => {
		if (!templateProvider.exportProvider) {
			return {
				error: true
			}
		}
		try {
			setIsPending(true)
			await templateProvider.exportProvider.updateExportedTemplate({
				templates,
				exportedTemplate,
				tableKey,
				tableContext,
				appContext,
				name,
				description,
			})
			setIsPending(false)
			return {
				error: false
			}
		} catch (error) {
			showError(error)
			console.error(error)
			setIsPending(false)
			return {
				error: true
			}
		}
	}, [tableContext, appContext, tableKey])
	
	
	return {
		isPending,
		addExportTemplate,
		updateExportTemplate,
	}
}