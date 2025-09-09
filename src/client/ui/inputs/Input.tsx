import React from 'react'
import { TextField, TextFieldProps } from '@mui/material'

export const Input = (props: TextFieldProps) => {
	return (
		<TextField
			variant="outlined"
			fullWidth
			sx={{
				'& .MuiOutlinedInput-root': {
					backgroundColor: '#F9FAFB',
					borderRadius: '10px',
					color: '#111827',
					'& fieldset': {
						borderColor: '#D1D5DB',
					},
					'&:hover fieldset': {
						borderColor: '#A1A1AA',
					},
					'&.Mui-focused fieldset': {
						borderColor: '#38bdf8',
					},
				},
			}}
			InputProps={{
				sx: {
					color: '#111827',
				},
			}}
			InputLabelProps={{
				sx: {
					color: '#6B7280',
					'&.Mui-focused': {
						color: '#38bdf8',
					},
				},
			}}
			{...props}
		/>
	)
}
