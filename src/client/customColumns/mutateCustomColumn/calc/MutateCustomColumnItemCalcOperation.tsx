import React, {useMemo} from 'react';

import {CalcCustomColumnOperation, CalcCustomColumnOperator} from "@customColumns/types/calcColumn";
import Stack from '@mui/material/Stack';
import {IconButton} from "@mui/material";
import {Delete as DeleteIcon} from "@mui/icons-material";
import {Select} from '@client/ui/select/Select';
import {useTranslate} from "@client/publicHooks/useTranslate";
import {CustomColumnReference} from "@client/customColumns/types";


const OPERATIONS: {
	value: CalcCustomColumnOperator,
	label: string
}[] = [
	{
		value: 'plus',
		label: 'plus',
	},
	{
		value: 'minus',
		label: 'minus',
	},
	{
		value: 'multiply',
		label: 'multiply',
	},
	{
		value: 'divide',
		label: 'divide',
	},
]


export const MutateCustomColumnItemCalcOperation = ({
														operation,
														index,
														hideOperator,
														onChangeOperation,
														onDeleteOperation,
														referenceColumns,
													}: {
														operation: CalcCustomColumnOperation
														onChangeOperation: (operation: CalcCustomColumnOperation, index: number) => void
														onDeleteOperation: (operation: CalcCustomColumnOperation, index: number) => void
														index: number
														referenceColumns: CustomColumnReference[]
														hideOperator: boolean
													}
) => {
	const translate = useTranslate()
	
	
	const dataSelectReferenceColumns = useMemo(() => {
		return referenceColumns.map((item) => {
			return {
				value: item.key as string,
				label: item.name,
			}
		})
		
	}, [referenceColumns])
	
	const dataSelectOperations = useMemo(() => {
		return OPERATIONS.map((item) => {
			return {
				value: item.value,
				label: translate(item.label),
			}
		})
	}, [translate])
	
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
					onClick={() => onDeleteOperation(operation, index)}
				>
					<DeleteIcon fontSize="small"/>
				</IconButton>
			</Stack>
			
			<Select
				value={operation.column_reference}
				onChange={(value) => {
					onChangeOperation({
						...operation,
						column_reference: value
					}, index)
				}}
				options={dataSelectReferenceColumns}
				label={translate('column')}
			/>
			
			{!hideOperator && <Select
                value={operation.operator}
                onChange={(value) => {
					onChangeOperation({
						...operation,
						operator: value
					}, index)
				}}
                options={dataSelectOperations}
            />}
		</Stack>
	);
};
