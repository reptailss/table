import React, {useContext, useMemo, useState} from 'react';
import {useGetRowKeyCb} from "@client/publicHooks/useGetRowKeyCb";
import {CustomColumnsRowContextValue} from "@client/context";
import {StaticCustomColumn} from "@customColumns/types/staticColumn";
import {Input} from '@client/ui/inputs/Input';
import Button from '@mui/material/Button';
import {useTranslate} from '@client/publicHooks/useTranslate';
import {SxStyle} from "@sx";
import Paper from '@mui/material/Paper';
import {Typography} from "@mui/material";
import {Spinner} from "@client/ui/spinner/Spinner";
import {useMutateStaticCustomValue} from "@client/publicHooks/useMutateStaticCustomValue";

const sx: SxStyle = {
	overflowY: 'auto',
	display: 'flex',
	flexDirection: 'column',
	backgroundColor: 'rgb(255, 255, 255)',
	borderRadius: '4px',
	maxHeight: '95vh',
	padding: '15px 10px 10px',
	flex: 1,
	maxWidth: {
		lg: '400px'
	},
	gap: '15px',
}
export const MutateStaticValue = ({
									  columnKey,
									  rowKey,
									  onSave,
								  }: {
	rowKey: string | number
	columnKey: string
	onSave: () => void
}) => {
	const {
		saveValue,
		deleteValue,
		isPending
	} = useMutateStaticCustomValue()
	
	const getRowKeyCb = useGetRowKeyCb()
	const customColumnsRow = useContext(CustomColumnsRowContextValue)
	
	const translate = useTranslate()
	
	const targetColumn: StaticCustomColumn | null = useMemo(() => {
		return customColumnsRow.find((col) => col.key === columnKey)?.customColumn as StaticCustomColumn || null
	}, [customColumnsRow, columnKey])
	
	const initialValue: string | number | null = useMemo(() => {
		if (!targetColumn) {
			return null
		}
		return targetColumn.values[rowKey] || null
	}, [targetColumn, rowKey])
	
	const [value, setValue] = useState(initialValue ? initialValue.toString() : '')
	
	const handleSave = async () => {
		if (!targetColumn) {
			return
		}
		const {error} = await saveValue(
			targetColumn.value_type === 'number' ? Number(value) : value,
			rowKey,
			columnKey
		)
		
		if (error) {
			return
		}
		onSave && onSave()
	}
	
	const handleDelete = async () => {
		if (!targetColumn) {
			return
		}
		const {error} = await deleteValue(
			rowKey,
			columnKey
		)
		
		if (error) {
			return
		}
		onSave && onSave()
	}
	return (
		<Paper
			sx={sx}
		>
			
			{isPending && <Spinner variant={'overlay'}/>}
			
			{targetColumn && <Typography
                variant={'body2'}
            >
				{translate('defaultValue')} : {targetColumn.default_value}
            </Typography>}
			
			<Input
				value={value}
				onChange={(e) => setValue(e.target.value)}
				disabled={!targetColumn}
				size={'small'}
				label={translate('value')}
				inputProps={{
					type: targetColumn?.value_type === 'number' ? 'number' : 'text'
				}}
			/>
			
			{initialValue && <Button
                onClick={handleDelete}
            >
				{translate('delete')}
            </Button>}
			
			<Button
				variant={'contained'}
				disabled={!targetColumn || isPending}
				onClick={handleSave}
			>
				{translate('save')}
			</Button>
		</Paper>
	);
};

