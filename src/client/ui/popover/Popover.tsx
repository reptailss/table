import React, {ReactElement, ReactNode} from 'react';
import {IconButton, Popover as PopoverLib} from "@mui/material";
import {CloseIconSvg} from "@client/icons/CloseIconSvg";

export const Popover = ({
								children,
								button,
								onClose
							}: {
	children: ReactNode
	onClose?: () => void
	button: ReactElement
}) => {
	
	const [anchorEl, setAnchorEl] = React.useState<HTMLButtonElement | null>(null);
	
	const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
		setAnchorEl(event.currentTarget);
	}
	
	const handleClose = () => {
		setAnchorEl(null)
		onClose && onClose()
	}
	
	const open = Boolean(anchorEl);
	
	return (
		<>
			<span
				onClick={handleClick}
			>
				{button}
			</span>
			
			{open && <PopoverLib
                open={open}
                anchorEl={anchorEl}
                onClose={handleClose}
                anchorOrigin={{
					vertical: 'bottom',
					horizontal: 'left',
				}}
            >
                <IconButton
                    sx={{
						position: 'absolute',
						right: '0',
						top: '0'
					}}
					onClick={handleClose}
                >
                    <CloseIconSvg/>
                </IconButton>
				{children}
            </PopoverLib>}
		</>
	);
};

