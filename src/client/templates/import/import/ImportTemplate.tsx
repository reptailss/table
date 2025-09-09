import React, {useEffect, useMemo, useState} from 'react';
import {IExportedTemplateRow} from "@client/templates/types/templateRow";
import {Spinner} from "@client/ui/spinner/Spinner";
import {Stack} from "@mui/material";
import Button from "@mui/material/Button";

import {Select} from '@client/ui/select/Select';
import {useGetTemplatesImportTargetRows} from "@client/templates/hooks/useGetTemplatesImportTargetRows";
import {useImportTemplate} from "@client/publicHooks/useImportTemplate";
import {useTranslate} from "@client/publicHooks/useTranslate";
import {useSetCustomColumns} from "@client/publicHooks/useSetCustomColumns";
import {useSetTemplates} from "@client/publicHooks/useSetTemplates";

export const ImportTemplate = ({
								   exportedTemplateRow,
								   onImport,
							   }: {
	exportedTemplateRow: IExportedTemplateRow<any>
	onImport: () => void
}) => {
	
	const [importTargetKey, setImportTargetKey] = useState<string>('')
	
	const translate = useTranslate()
	const setTemplates = useSetTemplates()
	
	const {
		getTemplateImportTargets,
		templateImportTargetRows,
		isLoading,
	} = useGetTemplatesImportTargetRows()
	
	const {
		importTemplate,
		isPending,
	} = useImportTemplate()
	
	const setCustomColumns = useSetCustomColumns()
	
	const handleSave = async () => {
		const importTarget = templateImportTargetRows.find((item) => String(item?.key) === importTargetKey)?.importTarget || null
		if (!importTarget) {
			return
		}
		const {error} = await importTemplate({
			exportedTemplate: exportedTemplateRow.exportedTemplate,
			importTarget
		})
		
		if (error) {
			return
		}
		onImport()
		await setTemplates()
		await setCustomColumns()
		
		
	}
	
	const options: {
		value: string
		label: string
	}[] = useMemo(() => {
		if (!templateImportTargetRows?.length) {
			return []
		}
		return templateImportTargetRows.map((templateRow) => {
			return {
				value: templateRow.key?.toString(),
				label: templateRow.name,
			}
		})
	}, [templateImportTargetRows])
	
	useEffect(() => {
		getTemplateImportTargets()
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
			
			
			<Select
				value={importTargetKey}
				onChange={setImportTargetKey}
				options={options}
			/>
			
			<Button
				onClick={handleSave}
				variant={'outlined'}
				disabled={!importTargetKey}
			>
				{translate('import')}
			</Button>
		
		</Stack>
	);
};

