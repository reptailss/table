import {useCallback} from "react";
import {useTargetRowsTemplate} from "@client/publicHooks/useTargetRowsTemplate";
import {useTargetRowTemplate} from "@client/publicHooks/useTargetRowTemplate";
import {useSetTargetRowTemplate} from "@client/publicHooks/useSetTargetRowTemplate";
import {useSetTargetRowsTemplate} from "@client/publicHooks/useSetTargetRowsTemplate";
import {useSetTemplates} from "@client/publicHooks/useSetTemplates";

export function useInitTemplates(): () => Promise<void> {
	
	const setTemplates = useSetTemplates()
	const targetRowsTemplate = useTargetRowsTemplate()
	const targetRowTemplate = useTargetRowTemplate()
	
	const setTargetRowTemplate = useSetTargetRowTemplate()
	const setTargetRowsTemplate = useSetTargetRowsTemplate()
	
	
	return useCallback(async () => {
		const templates = await setTemplates()
		if (!targetRowTemplate) {
			const rowTemplate = templates.find((item) => {
				return item.templateType === 'row'
			})
			if (rowTemplate) {
				setTargetRowTemplate(rowTemplate)
			}
		} else {
			const hasTargetTemplate = templates.find((item) => item.key?.toString() === targetRowTemplate.key.toString())
			setTargetRowTemplate(hasTargetTemplate || null)
		}
		if (!targetRowsTemplate) {
			const rowsTemplate = templates.find((item) => {
				return item.templateType === 'rows'
			})
			if (rowsTemplate) {
				setTargetRowsTemplate(rowsTemplate)
			}
		} else {
			const targetTemplate = templates.find((item) => item.key?.toString() === targetRowsTemplate.key.toString())
			setTargetRowsTemplate(targetTemplate || null)
		}
	}, [
		setTemplates,
		targetRowsTemplate,
		targetRowTemplate,
		setTargetRowTemplate,
		setTargetRowsTemplate,
	])
}