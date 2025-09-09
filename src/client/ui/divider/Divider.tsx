import React, {ReactNode} from 'react'
import Chip from '@mui/material/Chip'
import Stack from '@mui/material/Stack'
import DividerLib from '@mui/material/Divider'
import {SxStyle} from "@sx";

export const Divider = ({
							label,
							icon,
							sx,
						}: {
	label?: string
	icon?: ReactNode
	sx?: SxStyle
}) => {
	
	if (!label && !icon) {
		return <DividerLib/>
	}
	
	return (
		<DividerLib
			textAlign={'left'}
			sx={sx}
		>
			<Chip
				sx={{
					backgroundColor: '#2E3C43',
					color: 'white'
				}}
				label={<Stack
					direction={'row'}
					alignItems={'center'}
					gap={1}
				>
					{label && label}
					{icon && icon}
				</Stack>}
			/>
		</DividerLib>
	)
}
