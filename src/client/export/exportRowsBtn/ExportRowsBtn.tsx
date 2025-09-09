import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import React from 'react';
import {useTranslate} from "@client/publicHooks/useTranslate";
import {useExportProviders} from "@client/publicHooks/useExportProviders";
import {useRowsExport} from "@client/publicHooks/useRowsExport";
import GetAppIcon from "@mui/icons-material/GetApp";
import {SxStyle} from "@sx";
import {useTargetRowsTemplate} from '@client/publicHooks/useTargetRowsTemplate';

const sx: SxStyle = {
	textTransform: 'initial',
	fontSize: '10px'
}

export const ExportRowsBtn = () => {
	
	const translate = useTranslate()
	const rowsExport = useRowsExport()
	const exportProviders = useExportProviders()
	const targetRowsTemplate = useTargetRowsTemplate()
	
	return (
		<Stack
			gap={'3px'}
			direction={'row'}
			alignItems={'center'}
			justifyContent={'center'}
		>
			{exportProviders.map((exportProvider, i) => {
				return (
					<Button
						onClick={async () => await rowsExport(exportProvider)}
						key={i}
						size={'small'}
						endIcon={<GetAppIcon/>}
						sx={sx}
						disabled={!targetRowsTemplate}
					>
						{translate(exportProvider.name)}
					</Button>
				);
			})}
		</Stack>
	)
};

