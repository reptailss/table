import React, {useMemo} from 'react'
import {SidebarTableRenderView} from '@screens/render/interfaces/sidebarTableRender'
import Stack from "@mui/material/Stack";
import {Divider} from "@mui/material";
import {useSlotSidebar} from '@client/publicHooks/useSlotSidebar';
import {useTargetGroupColumns} from "@client/publicHooks/useTargetGroupColumns";
import {useTranslate} from '@client/publicHooks/useTranslate';
import {useScreenRender} from "@client/publicHooks/useScreenRender";
import {useSearchFields} from "@client/publicHooks/useSearchFields";
import {useSearchValue} from "@client/publicHooks/useSearchValue";
import {useSetSearchValue} from "@client/publicHooks/useSetSearchValue";
import {usePerPage} from "@client/publicHooks/usePerPage";
import {useSetPerPage} from "@client/publicHooks/useSetPerPage";
import {usePerPageOptions} from "@client/publicHooks/usePerPageOptions";
import sx from './sx'
import {Select} from '@client/ui/select/Select';
import {useTargetRowTemplate} from "@client/publicHooks/useTargetRowTemplate";
import {useSetTargetRowTemplate} from "@client/publicHooks/useSetTargetRowTemplate";
import {useTargetRowsTemplate} from '@client/publicHooks/useTargetRowsTemplate';
import {useSetTargetRowsTemplate} from '@client/publicHooks/useSetTargetRowsTemplate';
import {ExportRowsBtn} from "@client/export/exportRowsBtn/ExportRowsBtn";
import {DefaultExportRowsBtn} from "@client/export/exportRowsBtn/DefaultExportRowsBtn";
import {useAllTemplatesRows} from "@client/templates/hooks/useAllTemplatesRows";

export const SidebarExportScreenRender: SidebarTableRenderView = () => {
	
	
	const slotSidebar = useSlotSidebar()
	const targetGroupColumns = useTargetGroupColumns()
	const translate = useTranslate()
	const screenRender = useScreenRender()
	const searchFields = useSearchFields()
	const searchValue = useSearchValue()
	const setSearchValue = useSetSearchValue()
	const perPage = usePerPage()
	const setPerPage = useSetPerPage()
	const perPageOptions = usePerPageOptions()
	const templatesRows = useAllTemplatesRows()
	const targetRowTemplate = useTargetRowTemplate()
	const setTargetRowTemplate = useSetTargetRowTemplate()
	
	const targetRowsTemplate = useTargetRowsTemplate()
	const setTargetRowsTemplate = useSetTargetRowsTemplate()
	
	
	const optionsRow = useMemo(() => {
		if (!templatesRows.length) {
			return []
		}
		return templatesRows
			.filter((item) => item.templateType === 'row')
			.map((item) => {
				return {
					value: item.key.toString(),
					label: item.name,
				}
			})
	}, [templatesRows])
	
	const optionsRows = useMemo(() => {
		if (!templatesRows.length) {
			return []
		}
		return templatesRows
			.filter((item) => item.templateType === 'rows')
			.map((item) => {
				return {
					value: item.key.toString(),
					label: item.name,
				}
			})
	}, [templatesRows])
	
	return (
		<Stack
			gap={2}
			sx={sx.root}
		>
			{slotSidebar}
			
			<DefaultExportRowsBtn/>
			
			<Divider/>
			
			<Select
				value={targetRowTemplate?.key?.toString() || ''}
				onChange={(key) => {
					const template = templatesRows.find((item) => item.key.toString() === key.toString())
					if (template) {
						setTargetRowTemplate(template)
					}
				}}
				options={optionsRow}
				label={`${translate('template')}(${translate('oneRow')})`}
			/>
			
			<Select
				value={targetRowsTemplate?.key?.toString() || ''}
				onChange={(key) => {
					const template = templatesRows.find((item) => item.key.toString() === key.toString())
					if (template) {
						setTargetRowsTemplate(template)
					}
				}}
				options={optionsRows}
				label={`${translate('template')}(${translate('allRows')})`}
			/>
			
	
			
		
			
			
			
			<Divider/>
			
			<ExportRowsBtn/>
			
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


