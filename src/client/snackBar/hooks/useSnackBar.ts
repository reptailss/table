import {useCallback, useContext} from "react";
import {SnackBarContextValueSetter} from "@client/context";

export function useSnackBar(): (message: string, variant: 'error' | 'success' | 'warning') => void {
	const setSnackbar = useContext(SnackBarContextValueSetter)
	return useCallback((message: string, variant: 'error' | 'success' | 'warning') => {
		setSnackbar({
			open: true,
			variant,
			message
		})
	}, [])
}