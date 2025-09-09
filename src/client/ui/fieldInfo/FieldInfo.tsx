import React, {ReactNode} from 'react';
import {Box, Typography} from "@mui/material";
import sx from './sx'

export const FieldInfo = ({title, children}: {
	title?: ReactNode
	children?: ReactNode
}) => {
	return (
		<Box
			sx={sx.root}
		>
			{title && <Typography
                sx={sx.title}
            >
				{title}
            </Typography>}
			
			{children && children}
		</Box>
	);
};

