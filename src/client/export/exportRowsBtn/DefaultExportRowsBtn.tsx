import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import React from 'react';
import {useTranslate} from "@client/publicHooks/useTranslate";
import {useExportProviders} from "@client/publicHooks/useExportProviders";
import GetAppIcon from "@mui/icons-material/GetApp";
import {SxStyle} from "@sx";
import {useDefaultExport} from "@client/publicHooks/useDefaultExport";
import Typography from '@mui/material/Typography';

const sx: SxStyle = {
	textTransform: 'initial',
	fontSize: '10px'
}

export const DefaultExportRowsBtn = () => {
	
	const translate = useTranslate()
	const defaultExport = useDefaultExport()
	const exportProviders = useExportProviders()
	
	return (
		<Stack
			gap={'3px'}
			direction={'row'}
			alignItems={'center'}
			justifyContent={'center'}
		>
			<Typography
				variant={'caption'}
			>
				{translate('defaultExport')}:
			</Typography>
			{exportProviders.map((exportProvider, i) => {
				return (
					<Button
						onClick={async () => await defaultExport(exportProvider)}
						key={i}
						size={'small'}
						endIcon={<GetAppIcon/>}
						sx={sx}
					>
						{translate(exportProvider.name)}
					</Button>
				);
			})}
		</Stack>
	)
};

