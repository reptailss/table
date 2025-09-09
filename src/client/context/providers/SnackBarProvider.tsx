import React, {ReactNode, useState} from 'react'
import {SnackBarContextValue, SnackBarContextValueSetter} from "@client/context";
import {SnackBarState} from "@client/snackBar/types";

export const SnackBarProvider = ({children}: {
	children: ReactNode
}) => {
	
	const [snackBarState, setSnackBarState] = useState<SnackBarState>({
		message: null,
		variant: 'success',
		open: false,
	});
	
	return (
		<SnackBarContextValueSetter.Provider
			value={setSnackBarState}
		>
			<SnackBarContextValue.Provider
				value={snackBarState}
			>
				{children}
			</SnackBarContextValue.Provider>
		</SnackBarContextValueSetter.Provider>
	
	
	)
}

