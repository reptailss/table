import React, {useContext} from 'react';
import {SnackBarContextValue, SnackBarContextValueSetter} from "@client/context";
import Portal from '@mui/material/Portal';
import Snackbar from '@mui/material/Snackbar';
import {Alert, Typography} from "@mui/material";
import AlertTitle from "@mui/material/AlertTitle"

export const SnackBar = () => {
	
	const state = useContext(SnackBarContextValue)
	const setState = useContext(SnackBarContextValueSetter)
	
	const handleClose = () => {
		setState({
			open: false,
			message: state.message,
			variant: state.variant
		})
	};
	
	
	return (
		<Portal>
			<Snackbar
				anchorOrigin={{vertical: 'bottom', horizontal: 'right'}}
				open={state.open}
				autoHideDuration={2500}
				onClose={handleClose}
			>
				<Alert
					onClose={handleClose}
					severity={state.variant}
					sx={{width: '100%'}}
				>
					<AlertTitle>
						{state.message}
					</AlertTitle>
					
					<Typography
						component={'div'}
						variant={'body1'}
					>
					
					</Typography>
				</Alert>
			</Snackbar>
		</Portal>
	);
};

