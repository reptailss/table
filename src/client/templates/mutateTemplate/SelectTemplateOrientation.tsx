import React, {useMemo} from 'react';
import {TemplateOrientation} from "@templates/types/templateOrientation";
import {Select} from '@client/ui/select/Select';
import {useTranslate} from "@client/publicHooks/useTranslate";

export const SelectTemplateOrientation = ({
											  value,
											  onChange,
										  }: {
	value: TemplateOrientation
	onChange: (value: TemplateOrientation) => void
}) => {
	const translate = useTranslate()
	
	const options: {
		value: TemplateOrientation
		label: string
	}[] = useMemo(() => {
		return [
			{
				value: 'portrait',
				label: translate('portraitOrientation')
			},
			{
				value: 'landscape',
				label: translate('landscapeOrientation')
			},
		
		]
	}, [translate])
	return (
		<Select
			value={value}
			options={options}
			onChange={onChange}
			label={(translate('orientation'))}
		/>
	);
};

