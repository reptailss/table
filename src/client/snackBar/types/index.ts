export type SnackBarState = {
	open: boolean
	message: string | null
	variant: 'error' | 'success' | 'warning'
}