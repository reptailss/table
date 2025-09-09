import React from 'react';
import {useTranslate} from "@client/publicHooks/useTranslate";
import {RowExportBtnRenderView} from "@screens/render/interfaces/rowExportRender";
import {useRowExport} from "@client/publicHooks/useRowExport";
import GetAppIcon from "@mui/icons-material/GetApp";
import {useExportProviders} from "@client/publicHooks/useExportProviders";
import Button from "@mui/material/Button";
import {SxStyle} from "@sx";
import Stack from "@mui/material/Stack";
import {useTargetRowTemplate} from "@client/publicHooks/useTargetRowTemplate";


const sx: SxStyle = {
	textTransform: 'initial',
	fontSize: '10px'
}
export const RowExportBtnScreenRender: RowExportBtnRenderView<any> = ({
																		  row,
																		  rowIndex,
																	  }) => {
	
	const translate = useTranslate()
	const rowExport = useRowExport()
	const exportProviders = useExportProviders()
	const targetRowTemplate = useTargetRowTemplate()
	return (
		<Stack
			gap={'3px'}
			direction={'row'}
			alignItems={'center'}
		>
			{exportProviders.map((exportProvider, i) => {
				return (
					<Button
						onClick={async () => await rowExport({
							exportProvider,
							row
						})}
						key={i}
						size={'small'}
						endIcon={<GetAppIcon/>}
						sx={sx}
						disabled={!targetRowTemplate}
					>
						{translate(exportProvider.name)}
					</Button>
				);
			})}
		</Stack>
	)
	
};

