import React from 'react';
import {IconButton} from "@mui/material";
import {BurgerIconSvg} from "@client/icons/BurgerIconSvg";
import sx from './sx'
import {useShowSidebar } from '@client/publicHooks/useShowSidebar';
import {useSetShowSidebar} from "@client/publicHooks/useSetShowSidebar";

export const ToggleShowSidebarBtn = () => {
	
	const showSidebar = useShowSidebar()
	const setShowSidebar = useSetShowSidebar()
	
	const toggle = () => {
		setShowSidebar(!showSidebar)
	}
	return (
		<IconButton
			onClick={toggle}
			edge="start"
			sx={sx.root}
		>
			<BurgerIconSvg
				color={'currentColor'}
			/>
		</IconButton>
	);
};
