import React, {useCallback, useEffect, useMemo, useState} from 'react';
import Stack from "@mui/material/Stack";
import Typography from '@mui/material/Typography';
import sx from './sx'
import {RefreshIconSvg} from "@client/icons/RefreshIconSvg";
import {IconButton} from "@mui/material";
import {IExportTemplateRow} from "@client/templates/types/templateRow";
import {Spinner} from "@client/ui/spinner/Spinner";
import {useDeleteExportTemplate} from '@client/publicHooks/useDeleteExportTemplate';
import {useTemplatesProvider} from "@client/templates/hooks/useTemplatesProvider";
import {useTableKey} from "@client/publicHooks/useTableKey";
import {useAppContext} from "@client/publicHooks/useAppContext";
import {useTableContext} from "@client/publicHooks/useTableContext";
import {useScreenRender} from "@client/publicHooks/useScreenRender";
import {useTranslate} from "@client/publicHooks/useTranslate";
import {MutateExportTemplateModal} from "@client/templates/export/mutateExportTemplate/MutateExportTemplateModal";
import {ExportTemplateItem} from "@client/templates/export/list/ExportTemplateItem";
import {useShowError} from "@client/publicHooks/useShowError";


export const TemplatesExportList = ({
										getExportTemplates,
										exportTemplateRows,
										isLoading,
									}: {
	getExportTemplates: () => Promise<void>
	exportTemplateRows: IExportTemplateRow<any>[]
	isLoading: boolean
}) => {
	
	const [searchValue, setSearchValue] = useState<string>('')
	const [openModal, setOpenModal] = useState<boolean>(false)
	const [initial, setInitial] = useState<{
		exportTemplateRow: IExportTemplateRow<any> | null
		templates: any[] | null
	} | null>(null)
	
	const templateProvider = useTemplatesProvider()
	const tableKey = useTableKey()
	const appContext = useAppContext()
	const tableContext = useTableContext()
	const screenRender = useScreenRender()
	const translate = useTranslate()
	const showError = useShowError()
	
	const {
		deleteExportTemplate,
		isPending: isPendingDelete
	} = useDeleteExportTemplate()
	
	const filteredExportTemplateRows = useMemo(() => {
		if (!exportTemplateRows?.length) {
			return []
		}
		if (!searchValue) {
			return exportTemplateRows
		}
		const searchValueLowerCase = searchValue.toLowerCase()
		return exportTemplateRows.filter(({name}) => {
			return name.toLowerCase().trim().indexOf(searchValueLowerCase) !== -1
		})
	}, [exportTemplateRows, searchValue])
	
	
	const onEdit = useCallback(async (exportTemplateRow: IExportTemplateRow<any>) => {
		const exportProvider = templateProvider.exportProvider
		if (!exportProvider) {
			return
		}
		try {
			const initialTemplates = await exportProvider.getTemplatesFromExportedTemplate({
				exportedTemplate: exportTemplateRow.exportTemplate,
				tableContext,
				tableKey,
				appContext,
				
			})
			setInitial({
				exportTemplateRow,
				templates: initialTemplates,
			})
			setOpenModal(true)
		} catch (error) {
			showError(error)
			console.error(error)
		}
		
	}, [
		appContext,
		tableContext,
		tableKey,
		templateProvider.exportProvider,
	])
	
	const onDelete = useCallback(async (templateRow: IExportTemplateRow<any>) => {
		await deleteExportTemplate(templateRow.exportTemplate)
		await getExportTemplates()
	}, [deleteExportTemplate, getExportTemplates])
	
	
	const onCloseModal = useCallback(() => {
		setInitial(null)
		setOpenModal(false)
		
	}, [])
	
	const onSave = useCallback(async () => {
		setInitial(null)
		setOpenModal(false)
		
		await getExportTemplates()
	}, [])
	
	useEffect(() => {
		getExportTemplates()
	}, []);
	
	if (!templateProvider?.exportProvider) {
		return null
	}
	return (
		<Stack
			sx={sx.root}
		>
			{(isLoading || isPendingDelete) && <Spinner
                variant={'overlay'}
            />}
			
			<MutateExportTemplateModal
				initial={initial}
				onSave={onSave}
				openModal={openModal}
				onCloseModal={onCloseModal}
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
					onClick={getExportTemplates}
					disabled={isLoading || isPendingDelete}
				>
					<RefreshIconSvg/>
				</IconButton>
			</Stack>
			
			{!filteredExportTemplateRows.length && !isLoading && <Typography
                sx={sx.notFound}
            >
				{translate('notFound')}...
            </Typography>}
			
			
			<Stack
				gap={2}
				sx={sx.list}
			>
				{filteredExportTemplateRows.length >= 1 && filteredExportTemplateRows.map((exportTemplateRow, index) => {
					return (
						<ExportTemplateItem
							exportTemplateRow={exportTemplateRow}
							key={exportTemplateRow.key}
							onEdit={onEdit}
							onDelete={onDelete}
							disabled={isLoading || isPendingDelete}
						/>
					)
				})}
			</Stack>
		</Stack>
	);
};

