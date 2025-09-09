import React, {useMemo, useState} from 'react';
import {CustomColumn} from '@customColumns/types/customColumn';
import {useTranslate} from "@client/publicHooks/useTranslate";
import Button from '@mui/material/Button';
import {SxStyles} from "@sx";
import {Select} from "@client/ui/select/Select";
import Paper from '@mui/material/Paper';


const sx: SxStyles = {
	root: {
		padding: '20px 10px 10px',
		display: 'flex',
		flexDirection: 'column',
		gap: '20px',
		width: {
			xs: '100%',
			lg: '300px'
		}
	},
}


type ColumnType = CustomColumn['type']

const getDefaultColumnByType = (
	type: ColumnType,
	staticType: 'number' | 'string'
): CustomColumn => {
	
	switch (type) {
		case  'static': {
			if (staticType === 'number') {
				return {
					type: 'static',
					value_type: staticType,
					default_value: 0,
					values: {},
					settings: {
						show_in_group: 0,
						show_in_template: 0,
					},
					operation_settings: {
						is_average_enabled: 0,
						is_max_enabled: 0,
						is_min_enabled: 0,
						is_sum_enabled: 0,
					}
				}
			}
			return {
				type: 'static',
				value_type: staticType,
				default_value: '',
				values: {},
				settings: {
					show_in_group: 0,
					show_in_template: 0,
				}
			}
		}
		case 'calc': {
			return {
				type: 'calc',
				operations: [
					{
						operator: 'plus',
						column_reference: ''
					},
					{
						operator: 'plus',
						column_reference: ''
					}
				],
				settings: {
					show_in_group: 0,
					show_in_template: 0,
				},
				operation_settings: {
					is_average_enabled: 0,
					is_max_enabled: 0,
					is_min_enabled: 0,
					is_sum_enabled: 0,
				}
			}
		}
		case 'string-join': {
			return {
				type: 'string-join',
				values: [],
				separator: ' ',
				settings: {
					show_in_group: 0,
					show_in_template: 0,
				}
			}
		}
		
		case "number-to-word": {
			return {
				type: 'number-to-word',
				column_reference: '',
				settings: {
					show_in_group: 0,
					show_in_template: 0,
				}
			}
		}
	}
	
	
}


export const MutateAddCustomColumns = ({
										   onAddColumn
									   }: {
	onAddColumn: (column: CustomColumn) => void
}) => {
	
	const [type, setType] = useState<ColumnType>('static')
	const [staticType, setStaticType] = useState<'number' | 'string'>('number')
	
	const translate = useTranslate()
	
	const typesDataSelect: {
		value: ColumnType,
		label: string
	}[] = useMemo(() => {
		return [
			{
				value: 'static',
				label: translate('static')
			},
			{
				value: 'calc',
				label: translate('calc')
			},
			{
				value: 'string-join',
				label: translate('join')
			},
			{
				value: 'number-to-word',
				label: translate('transformNumberToWord')
			}
		]
	}, [translate])
	
	const staticTypesDataSelect: {
		value: 'number' | 'string',
		label: string
	}[] = useMemo(() => {
		return [
			{
				value: 'number',
				label: translate('number')
			},
			{
				value: 'string',
				label: translate('string')
			},
		]
	}, [translate])
	
	
	return (
		<Paper
			elevation={3}
			sx={sx.root}
		>
			
			<Select
				<ColumnType>
				value={type}
				onChange={setType}
				label={translate('type')}
				options={typesDataSelect}
			/>
			
			{type === 'static' && <Select
                value={staticType}
                onChange={setStaticType}
                label={translate('valueType')}
                options={staticTypesDataSelect}
            />}
			
			<Button
				variant={'outlined'}
				onClick={() => {
					onAddColumn(getDefaultColumnByType(type, staticType))
				}}
			>
				{translate('add')}
			</Button>
		</Paper>
	);
};
