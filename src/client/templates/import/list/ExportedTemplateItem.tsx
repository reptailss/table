import React from "react";
import {IExportedTemplateRow} from "@client/templates/types/templateRow";
import {Box, Button, Card, CardContent, Typography} from "@mui/material";
import {useTranslate} from "@client/publicHooks/useTranslate";
import AddIcon from '@mui/icons-material/Add';
export const ExportedTemplateItem = ({
										 exportedTemplateRow,
										 disabled,
										 onImport,
									 }: {
	exportedTemplateRow: IExportedTemplateRow<any>;
	onImport: (templateRow: IExportedTemplateRow<any>) => Promise<void>;
	disabled: boolean;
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
			<Box
				sx={{
					position: "absolute",
					top: 4,
					right: 4,
					display: "flex",
					gap: 0.5
			}}
			>
				<Button
					onClick={() => onImport(exportedTemplateRow)}
					disabled={disabled}
					sx={{
						textTransform:'initial'
					}}
					endIcon={<AddIcon/>}
				>
					{translate('import')}
				</Button>
			</Box>
			
			<CardContent
				sx={{p: "8px 12px"}}
			>
				<Typography
					variant="subtitle1"
					fontWeight={500}
					noWrap
				>
					{exportedTemplateRow.name}
				</Typography>
			</CardContent>
		</Card>
	)
}
