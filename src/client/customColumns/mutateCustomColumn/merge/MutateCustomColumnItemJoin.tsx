import React from 'react';

import Stack from '@mui/material/Stack';
import {StringJoinCustomColumn, StringJoinValueCustomColumn} from "@customColumns/types/stringJoinColumn";
import {CustomColumn} from "@customColumns/types/customColumn";
import {
	MutateCustomColumnItemMergeValue
} from "@client/customColumns/mutateCustomColumn/merge/MutateCustomColumnItemMergeValue";
import {useTranslate} from "@client/publicHooks/useTranslate";
import {Box, Button} from "@mui/material";
import {Input} from "@client/ui/inputs/Input";
import {SxStyle} from '@client/system/sx';
import {CustomColumnReference} from "@client/customColumns/types";


const sx: SxStyle = {
	padding: '10px 15px'
}


export const MutateCustomColumnItemJoin = ({
											   column,
											   referenceColumns,
											   onChangeColumn,
										   }: {
	column: StringJoinCustomColumn
	onChangeColumn: (customColumn: CustomColumn) => void
	referenceColumns: CustomColumnReference[]
}) => {
	
	const translate = useTranslate()
	
	const onChangeValue = (value: StringJoinValueCustomColumn, index: number) => {
		onChangeColumn({
			...column,
			values: column.values.map((val, i) => {
				if (i === index) {
					return value
				}
				return val
			})
		})
	}
	
	const onDeleteValue = (value: StringJoinValueCustomColumn, index: number) => {
		onChangeColumn({
			...column,
			values: column.values.filter((val, i) => i !== index)
		})
	}
	
	const addValue = () => {
		onChangeColumn({
			...column,
			values: [
				...column.values,
				{
					column_reference: referenceColumns.length >= 1 ? referenceColumns[0].key : ''
				}
			]
		})
	}
	
	const list = column?.values?.length >= 1 && column.values.map((value, i, array) => {
		return (
			<MutateCustomColumnItemMergeValue
				value={value}
				index={i}
				key={i}
				referenceColumns={referenceColumns}
				onChangeValue={onChangeValue}
				onDeleteValue={onDeleteValue}
			/>
		)
	})
	
	return (
		<Box
			sx={sx}
		>
			<Stack
				gap={1}
			>
				
				<Input
					label={translate('separator')}
					value={column.separator}
					onChange={(e) => {
						onChangeColumn({
							...column,
							separator: e.target.value,
						})
					}}
					size={'small'}
				/>
				
				<Button
					onClick={addValue}
				>
					{translate('add')}
				</Button>
				
				
				<Stack
					gap={1}
					direction={'row'}
					alignItems={'center'}
					flexWrap={'wrap'}
				>
					{list}
				</Stack>
			</Stack>
		</Box>
	)
	
};
