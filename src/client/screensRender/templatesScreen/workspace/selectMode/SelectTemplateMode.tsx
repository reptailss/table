import React, {useMemo} from 'react';
import {Button, Stack} from '@mui/material';
import {useTranslate} from "@client/publicHooks/useTranslate";
import {useTemplatesProvider} from '@client/templates/hooks/useTemplatesProvider';
import sx from './sx'

const BUTTONS: {
	label: string
	value: 'templates' | 'export' | 'import'
}[] = [
	{label: 'templates', value: 'templates'},
	{label: 'export', value: 'export'},
	{label: 'import', value: 'import'},
];

export const SelectTemplateMode = ({
									   value,
									   onChange,
								   }: {
	value: 'templates' | 'export' | 'import'
	onChange: (value: 'templates' | 'export' | 'import') => void
}) => {
	
	const templatesProviderContext = useTemplatesProvider()
	const translate = useTranslate()
	
	
	const buttons = useMemo(() => {
		if (!templatesProviderContext) {
			return []
		}
		return BUTTONS.filter((item) => {
			switch (item.label) {
				case 'export':
					return !!templatesProviderContext.exportProvider
				case 'import':
					return !!templatesProviderContext.importProvider
				default:
					return true
			}
		})
	}, [
		templatesProviderContext.exportProvider,
		templatesProviderContext.importProvider
	])
	
	
	if (!templatesProviderContext || (
		!templatesProviderContext.exportProvider &&
		!templatesProviderContext.importProvider
	)) {
		return null
	}
	
	return (
		<Stack
			gap={1}
			direction={'row'}
			flexWrap={'wrap'}
			sx={sx.root}
		
		>
			{buttons.map(btn => (
				<Button
					key={btn.value}
					onClick={() => onChange(btn.value)}
					sx={sx.btn}
					value={btn.value}
					size={'small'}
					variant={btn.value === value ? 'contained' : 'text'}
				>
					{translate(btn.label)}
				</Button>
			))}
		</Stack>
	);
}

