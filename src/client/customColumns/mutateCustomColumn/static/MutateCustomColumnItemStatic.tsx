import React from 'react';
import Stack from "@mui/material/Stack";
import {SxStyle} from "@sx";
import {CustomColumn} from "@customColumns/types/customColumn";
import {useTranslate} from "@client/publicHooks/useTranslate";
import {Input} from "@client/ui/inputs/Input";
import {StaticCustomColumn} from "@customColumns/types/staticColumn";
import Box from '@mui/material/Box';
import {
	OperationSettingsCustomColumn
} from "@client/customColumns/mutateCustomColumn/operationSettings/OperationSettingsCustomColumn";

const sx: SxStyle = {
	padding: '10px 15px'
}

interface IProps {
	column: StaticCustomColumn
	onChangeColumn: (customColumn: CustomColumn) => void
}

export const MutateCustomColumnItemStatic = ({
												 column,
												 onChangeColumn,
											 }: IProps) => {
	
	
	const translate = useTranslate()
	
	return (
		<Box
			sx={sx}
		>
			<Stack
				gap={1}
			>
				<Input
					label={translate('defaultValue')}
					value={column.default_value?.toString()}
					InputProps={column.value_type === 'number' ? {
						type: 'number',
					} : undefined}
					onChange={(e) => {
						onChangeColumn({
							...column,
							default_value: column.value_type === 'number' ? Number(e.target.value) as any : e.target.value as any,
						})
					}}
					size={'small'}
				/>
				
				{column.value_type === 'number' && <OperationSettingsCustomColumn
                    operationSettings={column.operation_settings}
                    onChangeOperationSettings={(value) => {
						onChangeColumn({
							...column,
							operation_settings: value
						})
					}}
                />}
			</Stack>
		</Box>
	);
};
