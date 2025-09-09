import React from "react";
import {ITemplateRow} from "@client/templates/types/templateRow";
import {Box, Card, CardContent, Divider, IconButton, Typography} from "@mui/material";
import {Delete as DeleteIcon, Edit as EditIcon} from "@mui/icons-material";
import {useTranslate} from "@client/publicHooks/useTranslate";
import AssignmentIcon from '@mui/icons-material/Assignment';

export const TemplateItem = ({
								 templateRow,
								 onEdit,
								 onDelete,
								 disabled,
							 }: {
	templateRow: ITemplateRow<any>
	onEdit: (templateRow: ITemplateRow<any>) => Promise<void>
	onDelete: (templateRow: ITemplateRow<any>) => Promise<void>
	disabled: boolean
}) => {
	
	const translate = useTranslate()
	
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
				<IconButton size="small" color="primary" onClick={() => onEdit(templateRow)} disabled={disabled}>
					<EditIcon fontSize="small"/>
				</IconButton>
				<IconButton size="small" color="error" onClick={() => onDelete(templateRow)} disabled={disabled}>
					<DeleteIcon fontSize="small"/>
				</IconButton>
			</Box>
			
			<CardContent sx={{p: "8px 12px!important"}}>
				<Typography
					variant="subtitle1"
					fontWeight={500}
					sx={{
						display: "flex",
						alignItems: "center",
						gap: '5px'
					}}
				>
					<AssignmentIcon
						fontSize={'small'}
					/>
					
					{translate(templateRow.templateType === 'row' ? 'oneRow' : templateRow.templateType === 'rows' ? 'allRows' : templateRow.templateType)}
				</Typography>
				
				<Divider/>
				
				<Typography
					variant="subtitle1"
					fontWeight={500}
					noWrap
					mt={1}
				>
					{templateRow.name}
				</Typography>
				{templateRow.description && (
					<Typography variant="body2" color="text.secondary" sx={{mt: 0.5}} noWrap>
						{templateRow.description}
					</Typography>
				)}
			</CardContent>
		</Card>
	)
}