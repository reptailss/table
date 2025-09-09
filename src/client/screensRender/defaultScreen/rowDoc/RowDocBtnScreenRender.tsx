import React from 'react';
import {SxStyle} from "@sx";
import {RowDocsBtnRenderView} from "@screens/render/interfaces/rowDocRender";
import {useDocCount} from "@client/publicHooks/useDocCount";
import {useGetRowKeyCb} from "@client/publicHooks/useGetRowKeyCb";
import ArticleIcon from '@mui/icons-material/Article';
import Badge from '@mui/material/Badge';
import {Button} from "@mui/material";
import {useTranslate} from '@client/publicHooks/useTranslate';
import {useRowGenerateDoc} from "@client/publicHooks/useRowGenerateDoc";
import {useTargetRowTemplate} from "@client/publicHooks/useTargetRowTemplate";
import {useDocTypes} from "@client/publicHooks/useDocTypes";
import {useOpenModalDocsList} from "@client/publicHooks/useOpenModalDocsList";

const sx: SxStyle = {
	textTransform: 'initial',
	fontSize: '10px',
	whiteSpace: 'nowrap',
}
export const RowDocBtnScreenRender: RowDocsBtnRenderView<any> = ({
																	 row,
																	 rowIndex,
																 }) => {
	
	const getRowCount = useDocCount()
	const getRowKeyCb = useGetRowKeyCb()
	const count = getRowCount(getRowKeyCb(row))
	const translate = useTranslate()
	const generateDoc = useRowGenerateDoc()
	const targetRowTemplate = useTargetRowTemplate()
	const docTypes = useDocTypes()
	const openModalDocsList = useOpenModalDocsList()
	return (
		<>
			<Button
				size={'small'}
				sx={sx}
				variant={'outlined'}
				onClick={()=>{
					openModalDocsList(
						String(getRowKeyCb(row))
					)
				}}
				startIcon={<Badge
					badgeContent={count || 0}
					color={'primary'}
				>
					<ArticleIcon
						color="action"
						fontSize={'small'}
					/>
				</Badge>}
			>
				{translate('docsList')}
			</Button>
			
			{docTypes.length >= 1 && docTypes.map((docType) => {
				return (
					<Button
						size={'small'}
						sx={sx}
						key={docType}
						variant={'text'}
						disabled={!targetRowTemplate}
						onClick={() => generateDoc(row, docType)}
						endIcon={<ArticleIcon
							color="action"
							fontSize={'small'}
						/>}
					>
						{docType}
					</Button>
				)
			})}
		
		</>
	)
	
};

