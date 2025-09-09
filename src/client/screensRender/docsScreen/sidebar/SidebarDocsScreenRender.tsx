import React, {useMemo} from 'react'
import {SidebarTableRenderView} from '@screens/render/interfaces/sidebarTableRender'
import Stack from "@mui/material/Stack";
import {Button, Divider} from "@mui/material";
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
import {useOpenModalDocsList} from "@client/publicHooks/useOpenModalDocsList";
import ArticleIcon from "@mui/icons-material/Article";
import {GenerateDocsRowsModal} from "@client/docs/generateDocsRows/GenerateDocsRowsModal";
import Badge from "@mui/material/Badge";
import {useDocCount} from "@client/publicHooks/useDocCount";
import {GenerateDocsMultipleRowModal} from "@client/docs/generateDocsMultipleRow/GenerateDocsMultipleRowModal";
import {useAllTemplatesRows} from "@client/templates/hooks/useAllTemplatesRows";

export const SidebarDocsScreenRender: SidebarTableRenderView = () => {
	
	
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
	
	const openModalDocsList = useOpenModalDocsList()
	const getDocsCount = useDocCount()
	
	const rowsDocsCount = getDocsCount('rows')
	const allDocsCount = getDocsCount('__all')
	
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
	
	
	return (
		<Stack
			gap={2}
			sx={sx.root}
		>
			{slotSidebar}
			
			<Button
				size={'small'}
				onClick={() => {
					openModalDocsList(null)
				}}
				sx={sx.btn}
				variant={'contained'}
				startIcon={<Badge
					badgeContent={allDocsCount || 0}
					color={'primary'}
				>
					<ArticleIcon
						color="action"
						fontSize={'small'}
					/>
				</Badge>}
			>
				{translate('docsList')}({translate('all')})
			</Button>
			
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
			
			
			<GenerateDocsMultipleRowModal/>
			
			<Divider/>
			
			<GenerateDocsRowsModal/>
			
		
			
			<Button
				size={'small'}
				onClick={() => {
					openModalDocsList('rows')
				}}
				sx={sx.btn}
				variant={'contained'}
				startIcon={<Badge
					badgeContent={rowsDocsCount || 0}
					color={'primary'}
				>
					<ArticleIcon
						color="action"
						fontSize={'small'}
					/>
				</Badge>}
			>
				{translate('docsList')}({translate('allRows')})
			</Button>
			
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


