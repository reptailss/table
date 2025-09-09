import React, {useMemo} from 'react';
import {StringJoinValueCustomColumn} from "@customColumns/types/stringJoinColumn";
import {useTranslate} from "@client/publicHooks/useTranslate";
import Stack from '@mui/material/Stack';
import {IconButton} from "@mui/material";
import {Delete as DeleteIcon} from "@mui/icons-material";
import {Select} from "@client/ui/select/Select";
import {CustomColumnReference} from "@client/customColumns/types";


export const MutateCustomColumnItemMergeValue = ({
													 value,
													 index,
													 onChangeValue,
													 onDeleteValue,
													 referenceColumns,
												 }: {
	value: StringJoinValueCustomColumn
	index: number
	onChangeValue: (value: StringJoinValueCustomColumn, index: number) => void
	onDeleteValue: (value: StringJoinValueCustomColumn, index: number) => void
	referenceColumns: CustomColumnReference[]
	
}) => {
	
	const translate = useTranslate()
	
	const dataSelectReferenceColumns = useMemo(() => {
		return referenceColumns.map((item) => {
			return {
				value: item.key as string,
				label: item.name,
			}
		})
		
	}, [referenceColumns])
	
	return (
		<Stack
			gap={1}
			sx={{
				width: '200px'
			}}
		>
			
			<Stack
				direction={'row'}
				justifyContent={'flex-end'}
			>
				<IconButton
					size="small" color="error"
					onClick={() => onDeleteValue(value, index)}
				>
					<DeleteIcon fontSize="small"/>
				</IconButton>
			</Stack>
			
			
			<Select
				value={value.column_reference}
				onChange={(newValue) => {
					onChangeValue({
						...value,
						column_reference: newValue
					}, index)
				}}
				options={dataSelectReferenceColumns}
				label={translate('column')}
			/>
		</Stack>
	);
};
