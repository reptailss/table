import React, {useEffect, useMemo, useState} from 'react';
import {IExportTemplateRow} from "@client/templates/types/templateRow";
import {Spinner} from "@client/ui/spinner/Spinner";
import {Input} from '@client/ui/inputs/Input';
import {Stack} from "@mui/material";

import Button from "@mui/material/Button";
import {SelectCheckedGroups} from "@client/ui/selectCheckedGroups/SelectCheckedGroups";
import {useSaveExportTemplate} from "@client/publicHooks/useSaveExportTemplate";
import {useGetTemplatesForExportRows} from '@client/templates/hooks/useGetTemplatesForExportRows';
import {useTableKey} from "@client/publicHooks/useTableKey";
import {useAppContext} from "@client/publicHooks/useAppContext";
import {useTableContext} from "@client/publicHooks/useTableContext";
import {useTranslate} from "@client/publicHooks/useTranslate";
import {useTemplatesProvider} from "@client/templates/hooks/useTemplatesProvider";


export const MutateExportTemplate = ({
										 initial,
										 onSave,
									 }: {
	
	initial: {
		exportTemplateRow: IExportTemplateRow<any> | null
		templates: any[] | null
	} | null
	onSave: () => Promise<void>
}) => {
	const templateProvider = useTemplatesProvider()
	
	const [name, setName] = useState<string>(initial?.exportTemplateRow?.name || '')
	const [description, setDescription] = useState<string | null>(initial?.exportTemplateRow?.description || null)
	const [templateKeys, setTemplateKeys] = useState<string[]>(() => initial?.templates?.map((template) => {
		return templateProvider.exportProvider?.getKeyFromTemplate({
			template,
			tableKey,
			tableContext,
			appContext,
		})?.toString() || ''
	}) || [])
	
	const tableKey = useTableKey()
	const appContext = useAppContext()
	const tableContext = useTableContext()
	const translate = useTranslate()
	
	const {
		isPending,
		updateExportTemplate,
		addExportTemplate,
	} = useSaveExportTemplate()
	
	const {
		getTemplates,
		templateRows,
		isLoading,
	} = useGetTemplatesForExportRows()
	
	const handleSave = async () => {
		const newTemplates = templateKeys.map((key) => {
			return templateRows.find((template) => template.key.toString() === key.toString())?.template || null
		}).filter((template) => !!template)
		if (!initial?.exportTemplateRow) {
			const {error} = await addExportTemplate({
				templates: newTemplates,
				name,
				description,
			})
			if (!error) {
				await onSave()
			}
		} else {
			const {error} = await updateExportTemplate({
				templates: newTemplates,
				name,
				description,
				exportedTemplate: initial.exportTemplateRow?.exportTemplate,
			})
			if (!error) {
				await onSave()
			}
		}
	}
	
	const options: {
		value: string
		label: string
		groupValue: ''
		data: ''
	}[] = useMemo(() => {
		if (!templateRows?.length) {
			return []
		}
		return templateRows.map((templateRow) => {
			return {
				value: templateRow.key?.toString(),
				label: templateRow.name,
				groupValue: '',
				data: ''
			}
		})
	}, [templateRows])
	useEffect(() => {
		getTemplates()
	}, []);
	return (
		<Stack
			gap={1}
			sx={{
				padding: '30px 15px',
				width: '100%',
			}}
		>
			{(isPending || isLoading) && <Spinner
                variant={'overlay'}
            />}
			
			<Input
				label={translate('templateName')}
				value={name || ''}
				onChange={(e) => setName(e.target.value)}
				size={'small'}
			/>
			
			
			<SelectCheckedGroups
				value={templateKeys}
				onChange={setTemplateKeys}
				options={options}
				label={translate('templates')}
			/>
			
			{templateProvider?.exportProvider?.enabledDescriptionField && <Input
                label={translate('templateDescription')}
                value={description || ''}
                onChange={(e) => setDescription(e.target.value)}
                size={'small'}
                multiline
                rows={4}
            />}
			
			<Button
				onClick={handleSave}
				variant={'outlined'}
			>
				{translate('save')}
			</Button>
		
		</Stack>
	);
};

