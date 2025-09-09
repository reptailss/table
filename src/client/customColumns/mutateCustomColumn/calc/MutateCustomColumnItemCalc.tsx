import React from 'react';

import Stack from '@mui/material/Stack';
import {
	MutateCustomColumnItemCalcOperation
} from "@client/customColumns/mutateCustomColumn/calc/MutateCustomColumnItemCalcOperation";
import {CustomColumn} from "@customColumns/types/customColumn";
import {CalcCustomColumn, CalcCustomColumnOperation} from "@customColumns/types/calcColumn";
import {SxStyle} from '@client/system/sx';
import {useTranslate} from '@client/publicHooks/useTranslate';
import {Box, Button} from "@mui/material";
import {Input} from "@client/ui/inputs/Input";
import {CustomColumnReference} from "@client/customColumns/types";
import {
	OperationSettingsCustomColumn
} from "@client/customColumns/mutateCustomColumn/operationSettings/OperationSettingsCustomColumn";


const sx: SxStyle = {
	padding: '10px 15px',
}


export const MutateCustomColumnItemCalc = ({
											   column,
											   referenceColumns,
											   onChangeColumn,
										   }: {
	column: CalcCustomColumn
	onChangeColumn: (customColumn: CustomColumn) => void
	referenceColumns: CustomColumnReference[]
}) => {
	
	const translate = useTranslate()
	
	
	const onChangeOperation = (operation: CalcCustomColumnOperation, operationIndex: number) => {
		onChangeColumn({
			...column,
			operations: column.operations.map((item, i) => {
				if (operationIndex !== i) {
					return item
				}
				return operation
			})
		})
	}
	
	const onDeleteOperation = (operation: CalcCustomColumnOperation, operationIndex: number) => {
		onChangeColumn({
			...column,
			operations: column.operations.filter((_, i) => operationIndex !== i)
		})
	}
	const addOperation = () => {
		onChangeColumn({
			...column,
			operations: [
				...column.operations,
				{
					operator: 'plus',
					column_reference: referenceColumns.length >= 1 ? referenceColumns[0].key : ''
				}
			]
		})
	}
	
	const list = column?.operations?.length >= 1 && column.operations.map((operation, i, array) => {
		return (
			<MutateCustomColumnItemCalcOperation
				operation={operation}
				index={i}
				key={i}
				hideOperator={array.length - 1 === i && i !== 0}
				referenceColumns={referenceColumns}
				onChangeOperation={onChangeOperation}
				onDeleteOperation={onDeleteOperation}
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
				<Button
					onClick={addOperation}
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
			
			<OperationSettingsCustomColumn
				operationSettings={column.operation_settings}
				onChangeOperationSettings={(value) => {
					onChangeColumn({
						...column,
						operation_settings: value
					})
				}}
			/>
		</Box>
	)
	
};
