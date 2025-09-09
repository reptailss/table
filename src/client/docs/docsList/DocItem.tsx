import React from 'react';
import {Box, Card, CardContent, IconButton, Typography} from "@mui/material";
import {Delete as DeleteIcon} from "@mui/icons-material";
import {DocRow} from "@client/docs/types";
import GetAppIcon from "@mui/icons-material/GetApp";

export const DocItem = ({
							onDownload,
							docRow,
							onDelete,
							disabled,
						}: {
	docRow: DocRow<any>
	onDownload: (docRow: DocRow<any>) => Promise<void>
	onDelete: (docRow: DocRow<any>) => Promise<void>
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
				<IconButton
					size="small" color="primary"
					onClick={() => onDownload(docRow)}
					disabled={disabled}
				>
					<GetAppIcon fontSize="small"/>
				</IconButton>
				<IconButton size="small" color="error" onClick={() => onDelete(docRow)} disabled={disabled}>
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
					{docRow.name}
				</Typography>
				
				<Typography
					variant="caption"
					sx={{
						display:'block'
					}}
				>
					<a
						href={docRow.filePath}
						target="_blank"
					>
						{docRow.filePath}
					</a>
				</Typography>
				
				<Typography
					variant="caption"
					noWrap
				>
					{docRow.dateAdd.toLocaleDateString()}
				</Typography>
			</CardContent>
		</Card>
	)
};

