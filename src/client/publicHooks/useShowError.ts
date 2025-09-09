import {useCallback, useContext} from "react";
import {SnackBarContextValueSetter} from "@client/context";
import {ClientErrorsHelper} from "@client/errors/ClientErrorsHelper";

export function useShowError(): (error: unknown) => void {
	const setSnackbar = useContext(SnackBarContextValueSetter)
	return useCallback((error: unknown) => {
		setSnackbar({
			open: true,
			variant: 'error',
			message: ClientErrorsHelper.buildErrorMessageFromError(error)
		})
	}, [])
}