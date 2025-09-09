import React, {ReactNode} from 'react';
import TableRow from "@mui/material/TableRow";
import {SxStyle} from "@sx";



export const RowViewComponent = ({
									 children,
									 sx
								 }: {
	children: ReactNode
	sx?: SxStyle
}) => {
	return (
		<TableRow
			sx={sx}
		>
			{children}
		</TableRow>
	);
};
