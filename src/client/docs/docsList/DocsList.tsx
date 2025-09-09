import React, {useCallback, useEffect} from 'react';
import {SxStyles} from "@sx";
import Paper from '@mui/material/Paper';
import {Spinner} from "@client/ui/spinner/Spinner";
import {useGetDocRows} from "@client/docs/hooks/useGetDocRows";
import Typography from "@mui/material/Typography";
import {useTranslate} from '@client/publicHooks/useTranslate';
import {DocItem} from "@client/docs/docsList/DocItem";
import Stack from '@mui/material/Stack';
import {DocRow} from "@client/docs/types";
import {RefreshIconSvg} from "@client/icons/RefreshIconSvg";
import {IconButton} from "@mui/material";
import {useDeleteDoc} from "@client/publicHooks/useDeleteDoc";
import {useDownloadDoc} from "@client/publicHooks/useDownloadDoc";

const sx: SxStyles = {
	root: {
		overflowY: 'auto',
		display: 'flex',
		flexDirection: 'column',
		backgroundColor: 'rgb(255, 255, 255)',
		borderRadius: '4px',
		maxHeight: '95vh',
		padding: '15px 10px 10px',
		flex: 1,
		maxWidth: {
			lg: '60vw'
		},
		gap: '15px',
	},
	notFound: {
		padding: '2rem'
	},
}


export const DocsList = ({
							 docsKey
						 }: {
	docsKey: string | null
}) => {
	const {
		getDocRows,
		isLoading,
		docRows,
	} = useGetDocRows()
	const {
		deleteDoc,
		isPending,
	} = useDeleteDoc()
	
	const{
		downloadDoc,
		isPending:isPendingDownload
	} = useDownloadDoc()
	
	const translate = useTranslate()
	
	const onDelete = useCallback(async (docRow: DocRow<any>) => {
		const{error} = await deleteDoc(docRow.doc)
		if(error){
			return
		}
		await getDocRows(docsKey)
	}, [deleteDoc])
	
	const onDownload = useCallback(async (docRow: DocRow<any>)=>{
		await downloadDoc(docRow.doc)
	},[downloadDoc])
	
	
	useEffect(() => {
		getDocRows(docsKey).then(() => {
		})
	}, [])
	
	return (
		<Paper
			sx={sx.root}
		>
			
			{(isLoading || isPending || isPendingDownload) && <Spinner variant={'overlay'}/>}
			
			<Stack
				gap={1}
				direction={{
					xs: 'column',
					lg: 'row'
				}}
				justifyContent={{
					lg: 'flex-end'
				}}
			>
				<IconButton
					onClick={() => getDocRows(docsKey)}
				>
					<RefreshIconSvg/>
				</IconButton>
			</Stack>
			
			{!isLoading && !docRows.length && <Typography
                sx={sx.notFound}
            >
				{translate('notFound')}...
            </Typography>}
			
			<Stack
				gap={1}
			>
				{docRows.length >= 1 && docRows.map((docRow, index) => {
					return (
						<DocItem
							key={index}
							docRow={docRow}
							onDelete={onDelete}
							onDownload={onDownload}
							disabled={isLoading || isPending || isPendingDownload}
						/>
					)
				})}
			</Stack>
		</Paper>
	);
};

