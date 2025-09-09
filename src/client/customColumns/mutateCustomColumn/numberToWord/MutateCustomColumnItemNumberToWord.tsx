import React, {useMemo} from 'react';

import Stack from '@mui/material/Stack';
import {CustomColumn} from "@customColumns/types/customColumn";
import {NumberToWordCustomColumn} from "@customColumns/types/numberToWordColumn";
import {SxStyle} from "@sx";
import {Select} from "@client/ui/select/Select";
import {useTranslate} from '@client/publicHooks/useTranslate';
import {CustomColumnReference} from "@client/customColumns/types";
import Box from '@mui/material/Box';


const sx: SxStyle = {
	padding: '10px 15px'
}

interface IProps {
	column: NumberToWordCustomColumn
	onChangeColumn: (customColumn: CustomColumn) => void
	referenceColumns: CustomColumnReference[]
}

export const MutateCustomColumnItemNumberToWord = ({
													   column,
													   referenceColumns,
													   onChangeColumn,
												   }: IProps) => {
	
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
		<Box
			sx={sx}
		>
			<Stack
				gap={1}
			>
				
				<Select
					value={column.column_reference}
					onChange={(newValue) => {
						onChangeColumn({
							...column,
							column_reference: newValue
						})
					}}
					options={dataSelectReferenceColumns}
					label={translate('column')}
				/>
			</Stack>
		</Box>
	)
	
};
