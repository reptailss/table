import React from "react";
import {IExportTemplateRow} from "@client/templates/types/templateRow";
import {Box, Card, CardContent, IconButton, Typography} from "@mui/material";
import {Delete as DeleteIcon, Edit as EditIcon} from "@mui/icons-material";

export const ExportTemplateItem = ({
									   exportTemplateRow,
									   onEdit,
									   onDelete,
									   disabled,
								   }: {
	exportTemplateRow: IExportTemplateRow<any>;
	onEdit: (templateRow: IExportTemplateRow<any>) => Promise<void>;
	onDelete: (templateRow: IExportTemplateRow<any>) => Promise<void>;
	disabled: boolean;
}) => (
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
			<IconButton size="small" color="primary" onClick={() => onEdit(exportTemplateRow)} disabled={disabled}>
				<EditIcon fontSize="small"/>
			</IconButton>
			<IconButton size="small" color="error" onClick={() => onDelete(exportTemplateRow)} disabled={disabled}>
				<DeleteIcon fontSize="small"/>
			</IconButton>
		</Box>
		
		<CardContent sx={{p: "8px 12px"}}>
			<Typography variant="subtitle1" fontWeight={500} noWrap>
				{exportTemplateRow.name}
			</Typography>
			{exportTemplateRow.description && (
				<Typography variant="body2" color="text.secondary" sx={{mt: 0.5}} noWrap>
					{exportTemplateRow.description}
				</Typography>
			)}
		</CardContent>
	</Card>
);
