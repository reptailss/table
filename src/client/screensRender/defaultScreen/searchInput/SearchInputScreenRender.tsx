import React, {useMemo} from 'react';
import {SearchInputRenderView} from "@screens/render/interfaces/searchInputRender";
import {InputAdornment, TextField} from "@mui/material";
import {SearchIconSvg} from "@client/icons/SearchIconSvg";
import {useDebounceCb} from "@client/hooks/debounce/useDebounceCb";
import {useTranslate} from "@client/publicHooks/useTranslate";


const SearchIcon = () => {
	return (
		<InputAdornment position="end">
			<SearchIconSvg/>
		</InputAdornment>
	)
}
export const SearchInputScreenRender: SearchInputRenderView<any> = ({
																		searchValue,
																		setSearchValue,
																	}) => {
	
	const translate = useTranslate()
	
	const onChange = useDebounceCb((searchValue)=>{
		setSearchValue(searchValue)
	},500)
	
	return (
		<TextField
			size={'small'}
			label={translate('search')}
			defaultValue={searchValue}
			fullWidth
			onChange={(e) => onChange(e.target.value)}
			InputProps={{
				endAdornment: <SearchIcon/>,
			}}
		/>
	);
};

