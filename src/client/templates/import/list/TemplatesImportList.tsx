import React, {useCallback, useEffect, useMemo, useState} from 'react';
import Stack from "@mui/material/Stack";
import Typography from '@mui/material/Typography';
import {RefreshIconSvg} from "@client/icons/RefreshIconSvg";
import {IconButton} from "@mui/material";
import {IExportedTemplateRow} from "@client/templates/types/templateRow";
import {Spinner} from "@client/ui/spinner/Spinner";

import {useGetExportedTemplateRows} from "@client/templates/hooks/useGetExportedTemplateRows";
import {useTemplatesProvider} from "@client/templates/hooks/useTemplatesProvider";
import {useTableKey} from "@client/publicHooks/useTableKey";
import {useAppContext} from "@client/publicHooks/useAppContext";
import {useTableContext} from "@client/publicHooks/useTableContext";
import {useScreenRender} from "@client/publicHooks/useScreenRender";
import {useTranslate} from "@client/publicHooks/useTranslate";
import sx from './sx'
import {ExportedTemplateItem} from "@client/templates/import/list/ExportedTemplateItem";
import {ImportTemplateModal} from "@client/templates/import/import/ImportTemplateModal";

export const TemplatesImportList = () => {
	
	const [searchValue, setSearchValue] = useState<string>('')
	const [openModal, setOpenModal] = useState<boolean>(false)
	const [exportedTemplateRow, setExportedTemplateRow] = useState<IExportedTemplateRow<any> | null>(null)
	
	const templateProvider = useTemplatesProvider()
	const tableKey = useTableKey()
	const appContext = useAppContext()
	const tableContext = useTableContext()
	const screenRender = useScreenRender()
	const translate = useTranslate()
	
	const {
		isLoading,
		getExportedTemplates,
		exportedTemplateRows,
	} = useGetExportedTemplateRows()
	
	
	const filteredExportedTemplateRows = useMemo(() => {
		if (!exportedTemplateRows?.length) {
			return []
		}
		if (!searchValue) {
			return exportedTemplateRows
		}
		const searchValueLowerCase = searchValue.toLowerCase()
		return exportedTemplateRows.filter(({name}) => {
			return name.toLowerCase().trim().indexOf(searchValueLowerCase) !== -1
		})
	}, [exportedTemplateRows, searchValue])
	
	
	const onImport = useCallback(async (templateRow: IExportedTemplateRow<any>) => {
		const exportProvider = templateProvider.exportProvider
		if (!exportProvider) {
			return
		}
		setExportedTemplateRow(templateRow)
		setOpenModal(true)
	}, [
		appContext,
		tableContext,
		tableKey,
		templateProvider.importProvider,
	])
	
	
	const onCloseModal = useCallback(() => {
		setOpenModal(false)
		setExportedTemplateRow(null)
	}, [])
	
	useEffect(() => {
		getExportedTemplates()
	}, []);
	
	if (!templateProvider?.importProvider) {
		return null
	}
	return (
		<Stack
			sx={sx.root}
		>
			{isLoading && <Spinner
                variant={'overlay'}
            />}
			
			{exportedTemplateRow && <ImportTemplateModal
                openModal={openModal}
                exportedTemplateRow={exportedTemplateRow}
                onCloseModal={onCloseModal}
                onImport={onCloseModal}
            />}
			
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
					onClick={getExportedTemplates}
					disabled={isLoading}
				>
					<RefreshIconSvg/>
				</IconButton>
			</Stack>
			
			{!filteredExportedTemplateRows.length && !isLoading && <Typography
                sx={sx.notFound}
            >
				{translate('notFound')}...
            </Typography>}
			
			
			<Stack
				gap={2}
				sx={sx.list}
			>
				{filteredExportedTemplateRows.length >= 1 && filteredExportedTemplateRows.map((exportedTemplateRow, index) => {
					return (
						<ExportedTemplateItem
							exportedTemplateRow={exportedTemplateRow}
							key={exportedTemplateRow.key}
							onImport={onImport}
							disabled={isLoading}
						/>
					)
				})}
			</Stack>
		</Stack>
	);
};

