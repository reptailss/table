import React from 'react';
import {RowViewComponent} from "@client/ui/tableView/RowViewComponent";
import {CellViewComponent} from "@client/ui/tableView/CellViewComponent";
import {GroupHeadRenderView} from "@screens/render/interfaces/groupHeadRender";
import IconButton from '@mui/material/IconButton';
import {DownIconSvg} from "@client/icons/DownIconSvg";
import {UpIconSvg} from "@client/icons/UpIconSvg";
import Stack from "@mui/material/Stack";
import {Typography} from "@mui/material";
import {SxStyle} from "@sx";
import {useScreenRender} from '@client/publicHooks/useScreenRender';
import {useTranslate} from '@client/publicHooks/useTranslate';

const sx: SxStyle = {
	'& .title-group': {
		fontWeight: 'bold',
	}
}

export const GroupHeadScreenRender: GroupHeadRenderView<any> = ({
																		  groupRow,
																		  groupRowIndex,
																		  showRows,
																		  setShowRows,
																	  }) => {
	
	const translate = useTranslate();
	const screenRender = useScreenRender();
	return (
		<>
			<RowViewComponent>
				<CellViewComponent
					colSpan={'100%'}
				>
					<Stack
						gap={1}
						direction={'row'}
						alignItems={'center'}
						flexWrap={'wrap'}
					>
						<screenRender.CheckboxSelectedGroupRender
							groupRowIndex={groupRowIndex}
							groupRow={groupRow}
						/>
						
						{groupRow.groupValues.map((group) => {
							return (
								<Typography
									sx={sx}
									key={group.value}
								>
									<span
										className={'title-group'}>{translate(group.groupColumn.name)} :</span> {group.value}
								</Typography>
							)
						})}({groupRow.rows.length})
						
						<IconButton
							onClick={() => {
								setShowRows(!showRows)
							}}
						>
							{showRows ? <DownIconSvg/> : <UpIconSvg/>}
						</IconButton>
					</Stack>
				</CellViewComponent>
			</RowViewComponent>
		</>
	);
};

