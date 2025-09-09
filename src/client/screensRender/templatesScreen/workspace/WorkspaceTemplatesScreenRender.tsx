import React, {useState} from 'react'
import {ContainerTableViewComponent} from "@client/ui/tableView/ContainerTableViewComponent";


import {WorkspaceTableRenderView} from "@screens/render/interfaces/workspaceTableRender";
import {useTemplatesProvider} from "@client/templates/hooks/useTemplatesProvider";
import {TemplatesList} from "@client/templates/list/TemplatesList";
import {TemplatesImportList} from '@client/templates/import/list/TemplatesImportList';
import {SelectTemplateMode} from "@client/screensRender/templatesScreen/workspace/selectMode/SelectTemplateMode";
import Box from '@mui/material/Box';
import {TemplatesExportList} from "@client/templates/export/list/TemplatesExportList";
import sx from "@client/screensRender/templatesScreen/workspace/sx";
import {Typography} from "@mui/material";
import {useTranslate} from "@client/publicHooks/useTranslate";
import {SidebarTemplatesScreenRender} from "@client/screensRender/templatesScreen/sidebar/SidebarTemplatesScreenRender";
import Stack from "@mui/material/Stack";
import {useGetExportTemplateRows} from "@client/templates/hooks/useGetExportTemplateRows";


export const WorkspaceTemplatesScreenRender: WorkspaceTableRenderView = () => {
	
	const [mode, setMode] = useState<'templates' | 'export' | 'import'>('templates');
	
	const templatesProvider = useTemplatesProvider()
	const translate = useTranslate()
	const {
		isLoading,
		getExportTemplates,
		exportTemplateRows,
	} = useGetExportTemplateRows()
	
	if (
		!templatesProvider
	) {
		return (
			<ContainerTableViewComponent>
				<Typography
					sx={sx.notFound}
				>
					{translate('notFoundProviders')}...
				</Typography>
			</ContainerTableViewComponent>
		
		)
	}
	return (
		<ContainerTableViewComponent>
			
			<Stack
				sx={{
					paddingTop: '10px'
				}}
				direction={{
					xs:'column',
					lg:'row'
				}}
				flexWrap={'wrap'}
				gap={2}
			>
				<SelectTemplateMode
					value={mode}
					onChange={setMode}
				/>
				
				<SidebarTemplatesScreenRender
					onSaveExportTemplate={getExportTemplates}
				/>
			</Stack>
			
			{mode === 'templates' && <TemplatesList/>}
			
			{mode === 'export' && <TemplatesExportList
				isLoading={isLoading}
                getExportTemplates={getExportTemplates}
                exportTemplateRows={exportTemplateRows}
			/>}
			
			{mode === 'import' && <TemplatesImportList />}
		
		</ContainerTableViewComponent>
	
	)
}

