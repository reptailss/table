import {useCallback, useState} from "react";
import {TemplateContent} from "@templates/types/templateContent";
import {TemplateDocName} from "@templates/types/templateDocName";
import {TemplateOrientation} from "@templates/types/templateOrientation";
import {TemplateType} from "@templates/types/templateType";
import {useTemplatesProvider} from "@client/templates/hooks/useTemplatesProvider";
import {useAppContext} from "@client/publicHooks/useAppContext";
import {useTableContext} from "@client/publicHooks/useTableContext";
import {useTableKey} from "@client/publicHooks/useTableKey";
import {useShowError} from "@client/publicHooks/useShowError";
import {useSetTemplates} from "@client/publicHooks/useSetTemplates";

export function useSaveTemplate<Template>(): {
	addTemplate: (props: {
		templateContent: TemplateContent
		name: string
		description: string | null
		templateDocName: TemplateDocName
		templateType: TemplateType
		templateOrientation: TemplateOrientation
		targetGroupKeys: string[]
	}) => Promise<{
		error: boolean
	}>
	updateTemplate: (props: {
		template: Template
		templateContent: TemplateContent
		name: string
		description: string | null
		templateDocName: TemplateDocName
		templateType: TemplateType
		templateOrientation: TemplateOrientation
	}) => Promise<{
		error: boolean
	}>
	isPending: boolean
} {
	const [isPending, setIsPending] = useState(false)
	
	const templateProvider = useTemplatesProvider()
	const appContext = useAppContext()
	const tableContext = useTableContext()
	const tableKey = useTableKey()
	const showError = useShowError()
	const setTemplates = useSetTemplates()
	
	const addTemplate = useCallback(async ({
											   templateContent,
											   name,
											   description,
											   templateDocName,
											   templateType,
											   templateOrientation,
											   targetGroupKeys,
										   }: {
		templateContent: TemplateContent
		name: string
		description: string | null
		templateDocName: TemplateDocName
		templateType: TemplateType
		templateOrientation: TemplateOrientation
		targetGroupKeys: string[]
	}) => {
		try {
			setIsPending(true)
			await templateProvider.addTemplate({
				tableContext,
				tableKey,
				templateContent,
				name,
				description,
				templateDocName,
				templateType,
				templateOrientation,
				targetGroupKeys,
				appContext,
			})
			setIsPending(false)
			await setTemplates()
			return {
				error: false
			}
		} catch (error) {
			console.error(error)
			showError(error)
			setIsPending(false)
			return {
				error: true
			}
		}
	}, [tableContext, tableKey, appContext,setTemplates])
	
	
	const updateTemplate = useCallback(async ({
												  templateContent,
												  template,
												  name,
												  description,
												  templateDocName,
												  templateOrientation
											  }: {
		templateContent: TemplateContent
		template: Template
		name: string
		description: string | null
		templateDocName: TemplateDocName
		templateOrientation: TemplateOrientation
	}) => {
		if (!templateProvider) {
			return {
				error: true
			}
		}
		try {
			setIsPending(true)
			await templateProvider.updateTemplate({
				tableContext,
				tableKey,
				templateContent,
				template,
				name,
				description,
				templateDocName,
				templateOrientation,
				appContext,
			})
			setIsPending(false)
			await setTemplates()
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
	}, [tableContext, appContext, tableKey,setTemplates])
	
	
	return {
		isPending,
		addTemplate,
		updateTemplate,
	}
}