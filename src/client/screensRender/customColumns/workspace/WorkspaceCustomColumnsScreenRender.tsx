import React, {useContext} from 'react'
import {ContainerTableViewComponent} from "@client/ui/tableView/ContainerTableViewComponent";


import {WorkspaceTableRenderView} from "@screens/render/interfaces/workspaceTableRender";
import sx from "@client/screensRender/templatesScreen/workspace/sx";
import {Typography} from "@mui/material";
import {useTranslate} from "@client/publicHooks/useTranslate";
import {CustomColumnsProviderContextValue} from "@client/context";
import {CustomColumnsList} from "@client/customColumns/list/CustomColumnsList";


export const WorkspaceCustomColumnsScreenRender: WorkspaceTableRenderView = () => {
	
	
	const customColumnsProvider = useContext(CustomColumnsProviderContextValue)
	const translate = useTranslate()
	
	if (
		!customColumnsProvider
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
			<CustomColumnsList/>
		</ContainerTableViewComponent>
	
	)
}

