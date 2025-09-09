import React, {ReactNode} from 'react';
import {Paper, TableContainer} from "@mui/material";
import {SxStyle} from "@sx";

const sx: SxStyle = {
	height: '100%',
	flex: 1,
	boxShadow: 'rgba(0, 0, 0, 0.15) 0px 0px 8px 0px',
	maxHeight: {
		lg: "calc(100vh - 127px)"
	},
	'.singleModePanel &': {
		maxHeight: {
			lg: 'calc(100vh - 200px)'
		},
	},
	'.fullScreenModePanel.singleModePanel  &': {
		maxHeight: {
			lg: "calc(100vh - 140px)"
		},
	},
}


export const ContainerTableViewComponent = ({
										 children,
									 }: {
	children: ReactNode
}) => {
	return (
		<TableContainer
			sx={sx}
			component={Paper}
			className={'containerTableRootTable'}
		>
			{children}
		</TableContainer>
	);
};
