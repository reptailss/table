import React, {useMemo} from 'react';
import {SelectPerPageRenderView} from "@screens/render/interfaces/selectPerPageRender";
import {Select} from "@client/ui/select/Select";
import {useTranslate} from "@client/publicHooks/useTranslate";

export const SelectPerPageScreenRender: SelectPerPageRenderView = ({
																			 perPage,
																			 perPageOptions,
																			 setPerPage,
																			 
																		 }) => {
	
	const translate = useTranslate()
	
	const options = useMemo(() => {
		return perPageOptions.map((value) => {
			return {
				value: value.toString(),
				label: value.toString()
			}
		})
	}, [perPageOptions])
	
	return (
		<Select
			label={translate('onThePage')}
			options={options}
			value={perPage?.toString()}
			onChange={(value) => setPerPage(Number(value))}
		/>
	);
};

