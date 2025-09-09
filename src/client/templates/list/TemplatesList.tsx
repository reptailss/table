import React, {useCallback, useMemo, useState} from 'react';
import Stack from "@mui/material/Stack";
import Typography from '@mui/material/Typography';
import sx from './sx'
import {ITemplateRow} from "@client/templates/types/templateRow";
import {TemplateDocName} from "@templates/types/templateDocName";
import {TemplateOrientation} from "@templates/types/templateOrientation";
import {TemplateContent} from "@templates/types/templateContent";

import {IGroupColumn} from "@columns/interfaces/groupColumn";
import {TemplateType} from "@templates/types/templateType";
import {useDeleteTemplate} from "@client/publicHooks/useDeleteTemplate";
import {useTableKey} from "@client/publicHooks/useTableKey";
import {useAppContext} from "@client/publicHooks/useAppContext";
import {useTemplatesProvider} from '@client/templates/hooks/useTemplatesProvider';
import {useTableContext} from "@client/publicHooks/useTableContext";
import {useScreenRender} from "@client/publicHooks/useScreenRender";
import {useTranslate} from "@client/publicHooks/useTranslate";
import {useGroupColumns} from "@client/publicHooks/useGroupColumns";
import {TemplateItem} from "@client/templates/list/TemplateItem";
import {MutateTemplateModal} from "@client/templates/mutateTemplate/MutateTemplateModal";
import {IconButton} from "@mui/material";
import {RefreshIconSvg} from "@client/icons/RefreshIconSvg";
import {useSetTemplates} from "@client/publicHooks/useSetTemplates";
import {useAllTemplatesRows} from "@client/templates/hooks/useAllTemplatesRows";

export const TemplatesList = () => {
	
	const [searchValue, setSearchValue] = useState<string>('')
	const [openModal, setOpenModal] = useState<boolean>(false)
	const [initial, setInitial] = useState<{
		templateRow: ITemplateRow<any>
		content: TemplateContent
		templateDocName: TemplateDocName
		templateOrientation: TemplateOrientation
		templateType: TemplateType
		targetGroupColumns: IGroupColumn<any>[]
	} | null>(null)
	
	const templateProvider = useTemplatesProvider()
	const groupColumns = useGroupColumns()
	const tableKey = useTableKey()
	const appContext = useAppContext()
	const tableContext = useTableContext()
	const screenRender = useScreenRender()
	const translate = useTranslate()
	const allTemplatesRows = useAllTemplatesRows()
	const setTemplates = useSetTemplates()
	
	const {
		deleteTemplate,
		isPending: isPendingDelete
	} = useDeleteTemplate()
	
	const filteredTemplateRows = useMemo(() => {
		if (!allTemplatesRows?.length) {
			return []
		}
		if (!searchValue) {
			return allTemplatesRows
		}
		const searchValueLowerCase = searchValue.toLowerCase()
		return allTemplatesRows.filter(({name}) => {
			return name.toLowerCase().trim().indexOf(searchValueLowerCase) !== -1
		})
	}, [allTemplatesRows, searchValue])
	
	
	const onEdit = useCallback(async (templateRow: ITemplateRow<any>) => {
		if (!templateProvider) {
			return
		}
		
		const initialTemplateOrientation = templateProvider.getOrientationFromTemplate({
			template: templateRow.template,
			tableKey,
			tableContext,
			appContext,
		})
		const templateType = templateProvider.getTemplateTypeFromTemplate({
			template: templateRow.template,
			tableContext,
			tableKey,
			appContext,
		})
		const initialContent = templateProvider.getTemplateContentFromTemplate({
			template: templateRow.template,
			tableContext,
			tableKey,
			appContext,
		})
		const groupKeys = templateProvider.getGroupKeysFromTemplate({
			appContext,
			template: templateRow.template,
			tableContext,
			tableKey,
		})
		const groups: IGroupColumn<any>[] = []
		
		if (groupKeys.length) {
			groupKeys.forEach((key) => {
				const group = groupColumns.find((col) => col.key === key)
				if (group) {
					groups.push(group)
				}
			})
		}
		const initialTemplateDocName = templateProvider.getTemplateDocNameFromTemplate({
			template: templateRow.template,
			tableKey,
			tableContext,
			appContext,
		})
		setInitial({
			templateRow,
			content: initialContent,
			targetGroupColumns: groups,
			templateType,
			templateOrientation: initialTemplateOrientation,
			templateDocName: initialTemplateDocName,
		})
		
		setOpenModal(true)
	}, [
		templateProvider,
		appContext,
		tableContext,
		tableKey,
		groupColumns,
	])
	
	const onDelete = useCallback(async (templateRow: ITemplateRow<any>) => {
		await deleteTemplate(templateRow.template)
	}, [deleteTemplate])
	
	const onCloseModal = useCallback(() => {
		setInitial(null)
		setOpenModal(false)
	}, [])
	
	return (
		<Stack
			sx={sx.root}
		>
			<MutateTemplateModal
				openModal={openModal}
				onCloseModal={onCloseModal}
				onSave={onCloseModal}
				initial={initial}
			/>
			<Stack
				gap={1}
				direction={'row'}
				alignItems={'center'}
			>
				<screenRender.SearchInputRender
					searchValue={searchValue}
					setSearchValue={setSearchValue}
				/>
				<IconButton
					onClick={setTemplates}
				>
					<RefreshIconSvg/>
				</IconButton>
			
			</Stack>
			
			
			{!filteredTemplateRows.length && <Typography
                sx={sx.notFound}
            >
				{translate('notFound')}...
            </Typography>}
			
			
			<Stack
				gap={2}
				sx={sx.list}
			>
				{filteredTemplateRows.length >= 1 && filteredTemplateRows.map((templateRow, index) => {
					return (
						<TemplateItem
							templateRow={templateRow}
							key={templateRow.key}
							onEdit={onEdit}
							onDelete={onDelete}
							disabled={isPendingDelete}
						/>
					)
				})}
			</Stack>
		</Stack>
	);
};

