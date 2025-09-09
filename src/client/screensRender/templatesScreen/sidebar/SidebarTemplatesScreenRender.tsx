import React, {useCallback, useState} from 'react'
import sx from './sx'
import Button from '@mui/material/Button';
import {useTemplatesProvider} from '@client/templates/hooks/useTemplatesProvider';
import {useTranslate} from '@client/publicHooks/useTranslate';
import {MutateTemplateModal} from "@client/templates/mutateTemplate/MutateTemplateModal";
import {MutateExportTemplateModal} from "@client/templates/export/mutateExportTemplate/MutateExportTemplateModal";
import Stack from "@mui/material/Stack";

export const SidebarTemplatesScreenRender = ({onSaveExportTemplate}: {
	onSaveExportTemplate: () => Promise<void>
}) => {
	
	const [openModalMutateTemplate, setOpenModalMutateTemplate] = useState<boolean>(false)
	const [openModalMutateTemplateExport, setOpenModalMutateTemplateExport] = useState<boolean>(false)
	
	const templatesProvider = useTemplatesProvider()
	const translate = useTranslate()
	
	const onOpenModalMutateTemplate = () => {
		setOpenModalMutateTemplate(true)
	}
	
	const onOpenModalMutateTemplateExport = () => {
		setOpenModalMutateTemplateExport(true)
	}
	const onCloseModalMutateTemplate = useCallback(() => {
		setOpenModalMutateTemplate(false)
	}, [])
	
	const onCloseModalMutateTemplateExport = useCallback(() => {
		setOpenModalMutateTemplateExport(false)
	}, [])
	
	const handleSaveExportTemplate = useCallback(async () => {
		setOpenModalMutateTemplateExport(false)
		await onSaveExportTemplate()
	}, [])
	
	if (
		!templatesProvider
	) {
		return null
	}
	
	return (
		<>
			<Stack
				gap={1}
				direction={{
					xs: 'column',
					lg: 'row'
				}}
			>
				<Button
					onClick={onOpenModalMutateTemplate}
					sx={sx.btn}
					size={'small'}
				>
					{translate('addTemplate')}
				</Button>
				
				<Button
					onClick={onOpenModalMutateTemplateExport}
					sx={sx.btn}
					size={'small'}
				>
					{translate('addExport')}
				</Button>
			</Stack>
			
			<MutateTemplateModal
				initial={null}
				onSave={onCloseModalMutateTemplate}
				openModal={openModalMutateTemplate}
				onCloseModal={onCloseModalMutateTemplate}
			/>
			
			<MutateExportTemplateModal
				initial={null}
				onSave={handleSaveExportTemplate}
				openModal={openModalMutateTemplateExport}
				onCloseModal={onCloseModalMutateTemplateExport}
			/>
		</>
	)
}


