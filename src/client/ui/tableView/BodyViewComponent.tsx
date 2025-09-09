import TableBody from '@mui/material/TableBody';
import React, {ReactNode} from 'react';
import {SxStyle} from "@sx";


export const BodyViewComponent = ({
							   children,
							   sx,
						   }: {
	children: ReactNode
	sx?: SxStyle
}) => {
	return (
		<TableBody
			sx={sx}
		>
			{children}
		</TableBody>
	);
};
