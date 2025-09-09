import React from 'react'
import {SidebarTableRenderView} from '@screens/render/interfaces/sidebarTableRender'
import Stack from "@mui/material/Stack";
import {useSlotSidebar} from '@client/publicHooks/useSlotSidebar';
import {useScreenRender} from "@client/publicHooks/useScreenRender";
import {useTargetGroupColumns} from "@client/publicHooks/useTargetGroupColumns";
import {useSearchFields} from "@client/publicHooks/useSearchFields";
import {useSearchValue} from "@client/publicHooks/useSearchValue";
import {useSetSearchValue} from '@client/publicHooks/useSetSearchValue';
import {usePerPage} from "@client/publicHooks/usePerPage";
import { useSetPerPage } from '@client/publicHooks/useSetPerPage';
import {usePerPageOptions} from "@client/publicHooks/usePerPageOptions";

export const SidebarScreenRender: SidebarTableRenderView = () => {
	
	const slotSidebar = useSlotSidebar()
	const screenRender = useScreenRender()
	const targetGroupColumns = useTargetGroupColumns()
	const searchFields = useSearchFields()
	const searchValue = useSearchValue()
	const setSearchValue = useSetSearchValue()
	const perPage = usePerPage()
	const setPerPage = useSetPerPage()
	const perPageOptions = usePerPageOptions()
	
	return (
		<Stack
			gap={2}
		>
			
			{slotSidebar}
			
			{searchFields.length >= 1 && <screenRender.SearchInputRender
                searchValue={searchValue}
                setSearchValue={setSearchValue}
            />}
			
			<screenRender.SelectPerPageRender
				perPage={perPage}
				perPageOptions={perPageOptions}
				setPerPage={setPerPage}
			/>
			
			<screenRender.SelectTargetGroupColumnRender/>
			
			<screenRender.SidebarSelectedRowsRender/>
			
			{targetGroupColumns.length >= 1 && <screenRender.SidebarSelectedGroupsRender/>}
		
		</Stack>
	)
}


