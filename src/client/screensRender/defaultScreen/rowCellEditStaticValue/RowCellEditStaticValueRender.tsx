import React from 'react';
import {RowCellEditStaticValueRenderView} from "@screens/render/interfaces/rowCellEditStaticValueRender";
import {Edit as EditIcon} from "@mui/icons-material";
import {IconButton} from "@mui/material";
import {SxStyle} from "@sx";
import {useOpenModalEditStaticValue} from "@client/publicHooks/useOpenModalEditStaticValue";
import {useGetRowKeyCb} from "@client/publicHooks/useGetRowKeyCb";

const sx: SxStyle = {
	marginRight: '5px'
}

export const RowCellEditStaticValueRender: RowCellEditStaticValueRenderView<any> = (props) => {
	
	const openModalEditStaticValue = useOpenModalEditStaticValue()
	const getRowKeyCb = useGetRowKeyCb()
	
	return (
		<IconButton
			sx={sx}
			onClick={() => {
				openModalEditStaticValue(
					getRowKeyCb(props.row),
					props.rowColumn.key
				)
			}}
		>
			<EditIcon fontSize="small"/>
		</IconButton>
	);
};

