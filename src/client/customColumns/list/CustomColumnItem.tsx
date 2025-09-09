import React from "react";
import {Box, Card, CardContent, IconButton, Typography} from "@mui/material";
import {Delete as DeleteIcon, Edit as EditIcon} from "@mui/icons-material";
import {CustomColumnRow} from "@client/customColumns/types";

export const CustomColumnItem = ({
									 customColumnRow,
									 onEdit,
									 onDelete,
									 disabled,
								 }: {
	customColumnRow: CustomColumnRow<any>
	onEdit: (customColumnRow: CustomColumnRow<any>) => Promise<void>
	onDelete: (customColumnRow: CustomColumnRow<any>) => Promise<void>
	disabled: boolean
}) => {
	
	
	return (
		<Card
			variant="outlined"
			sx={{
				borderRadius: 2,
				p: 1,
				boxShadow: 1,
				position: "relative",
				transition: "0.2s",
				"&:hover": {boxShadow: 4, transform: "translateY(-2px)"},
			}}
		>
			<Box sx={{position: "absolute", top: 4, right: 4, display: "flex", gap: 0.5}}>
				<IconButton size="small" color="primary" onClick={() => onEdit(customColumnRow)} disabled={disabled}>
					<EditIcon fontSize="small"/>
				</IconButton>
				<IconButton size="small" color="error" onClick={() => onDelete(customColumnRow)} disabled={disabled}>
					<DeleteIcon fontSize="small"/>
				</IconButton>
			</Box>
			
			<CardContent sx={{p: "8px 12px!important"}}>
				
				<Typography
					variant="subtitle1"
					fontWeight={500}
					noWrap
					mt={1}
				>
					{customColumnRow.name}
				</Typography>
			</CardContent>
		</Card>
	)
}