import React, {useCallback, useContext, useMemo, useState} from 'react';
import Stack from "@mui/material/Stack";
import Typography from '@mui/material/Typography';
import sx from './sx'
import {useTemplatesProvider} from '@client/templates/hooks/useTemplatesProvider';
import {Button, IconButton} from "@mui/material";
import {RefreshIconSvg} from "@client/icons/RefreshIconSvg";
import {CustomColumnsRowContextValue} from "@client/context";
import {useTranslate} from "@client/publicHooks/useTranslate";
import {useScreenRender} from "@client/publicHooks/useScreenRender";
import {CustomColumnItem} from "@client/customColumns/list/CustomColumnItem";
import {MutateCustomColumnModal} from "@client/customColumns/mutateCustomColumn/MutateCustomColumnModal";
import {Spinner} from "@client/ui/spinner/Spinner";
import {CustomColumnRow} from "@client/customColumns/types";
import {useDeleteCustomColumn} from "@client/publicHooks/useDeleteCustomColumn";
import {useSetCustomColumns} from "@client/publicHooks/useSetCustomColumns";

export const CustomColumnsList = () => {
	
	const [isLoading, setIsLoading] = useState<boolean>(false)
	const [searchValue, setSearchValue] = useState<string>('')
	const [openModal, setOpenModal] = useState<boolean>(false)
	const [initial, setInitial] = useState<CustomColumnRow<any> | null>(null)
	const screenRender = useScreenRender()
	
	const templateProvider = useTemplatesProvider()
	const customColumnsRows = useContext(CustomColumnsRowContextValue)
	const translate = useTranslate()
	const setCustomColumns = useSetCustomColumns()
	const {
		deleteCustomColumn,
		isPending: isPendingDelete
	} = useDeleteCustomColumn()
	
	const filteredCustomColumns = useMemo(() => {
		if (!customColumnsRows?.length) {
			return []
		}
		if (!searchValue) {
			return customColumnsRows
		}
		const searchValueLowerCase = searchValue.toLowerCase()
		return customColumnsRows.filter(({name}) => {
			return name.toLowerCase().trim().indexOf(searchValueLowerCase) !== -1
		})
	}, [customColumnsRows, searchValue])
	
	
	const onEdit = useCallback(async (customColumnRow: CustomColumnRow<any>) => {
		if (!templateProvider) {
			return
		}
		
		setInitial(customColumnRow)
		setOpenModal(true)
	}, [])
	
	const onCloseModal = useCallback(() => {
		setInitial(null)
		setOpenModal(false)
	}, [])
	
	const refetchCustomColumns = useCallback(async () => {
		setIsLoading(true)
		await setCustomColumns()
		setIsLoading(false)
	}, [setCustomColumns])
	
	const onDelete = useCallback(async (customColumnRow: CustomColumnRow<any>) => {
		await deleteCustomColumn({
			column: customColumnRow.column,
			customColumn: customColumnRow.customColumn,
			name: customColumnRow.name,
			key: customColumnRow.key
		})
	}, [])
	
	const onAdd = () => {
		setInitial(null)
		setOpenModal(true)
	}
	
	return (
		<Stack
			sx={sx.root}
		>
			{isLoading && <Spinner variant={'overlay'}/>}
			
			<MutateCustomColumnModal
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
					onClick={refetchCustomColumns}
				>
					<RefreshIconSvg/>
				</IconButton>
				<Button
					onClick={onAdd}
				>
					{translate('add')}
				</Button>
			
			</Stack>
			
			{!filteredCustomColumns.length && <Typography
                sx={sx.notFound}
            >
				{translate('notFound')}...
            </Typography>}
			
			
			<Stack
				gap={2}
				sx={sx.list}
			>
				{customColumnsRows?.length >= 1 && customColumnsRows.map((customColumnRow, index) => {
					return (
						<CustomColumnItem
							customColumnRow={customColumnRow}
							key={customColumnRow.key}
							onEdit={onEdit}
							onDelete={onDelete}
							disabled={isPendingDelete || isLoading}
						/>
					)
				})}
			</Stack>
		</Stack>
	);
};

