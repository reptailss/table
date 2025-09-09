import React, {useMemo, useState} from 'react';
import {SxStyle} from "@sx";
import {Spinner} from "@client/ui/spinner/Spinner";
import Paper from '@mui/material/Paper';
import {Select} from "@client/ui/select/Select";
import {useTargetRowsTemplate} from "@client/publicHooks/useTargetRowsTemplate";
import {useTranslate} from "@client/publicHooks/useTranslate";
import {Button} from "@mui/material";
import {useDocTypes} from "@client/publicHooks/useDocTypes";
import {useTargetRowTemplate} from "@client/publicHooks/useTargetRowTemplate";
import {useSetTargetRowTemplate} from "@client/publicHooks/useSetTargetRowTemplate";
import {useRowMultipleGenerateDocs} from "@client/publicHooks/useRowMultipleGenerateDocs";
import {useFilteredRows} from "@client/publicHooks/useFilteredRows";
import {useSelectedRows} from "@client/publicHooks/useSelectedRows";
import { useAllTemplatesRows } from '@client/templates/hooks/useAllTemplatesRows';

const sx: SxStyle = {
	overflowY: 'auto',
	display: 'flex',
	flexDirection: 'column',
	backgroundColor: 'rgb(255, 255, 255)',
	borderRadius: '4px',
	maxHeight: '95vh',
	padding: '15px 10px 10px',
	flex: 1,
	maxWidth: {
		lg: '400px'
	},
	gap: '15px',
}

export const GenerateDocsMultipleRow = ({onGenerate}: {
	onGenerate: () => void,
}) => {
	const filteredRows = useFilteredRows()
	const selectedRows = useSelectedRows()
	const docTypes = useDocTypes()
	const [docType, setDocType] = useState<string | null>(docTypes.length >= 1 ? docTypes[0] : null)
	const targetRowsTemplate = useTargetRowsTemplate()
	const templatesRows = useAllTemplatesRows()
	const translate = useTranslate()
	const targetRowTemplate = useTargetRowTemplate()
	const setTargetRowTemplate = useSetTargetRowTemplate()
	
	const {
		generateDocs,
		isPending,
	} = useRowMultipleGenerateDocs()
	
	const optionsRow = useMemo(() => {
		if (!templatesRows.length) {
			return []
		}
		return templatesRows
			.filter((item) => item.templateType === 'row')
			.map((item) => {
				return {
					value: item.key.toString(),
					label: item.name,
				}
			})
	}, [templatesRows])
	
	const optionsDocTypes = useMemo(() => {
		if (!docTypes.length) {
			return []
		}
		return docTypes.map((item) => {
			return {
				value: item,
				label: item
			}
		})
	}, [docTypes])
	
	const handleGenerate = async () => {
		if (!docType) {
			return
		}
		const {error} = await generateDocs(docType)
		if (error) {
			return
		}
		onGenerate()
	}
	
	const rowsCount = useMemo(() => {
		return filteredRows.filter((row) => {
			return selectedRows.isSelectRow(row)
		}).length
	}, [filteredRows, selectedRows])
	
	return (
		<Paper
			sx={sx}
		>
			
			{isPending && <Spinner variant={'overlay'}/>}
			
			<Select
				value={targetRowTemplate?.key?.toString() || ''}
				onChange={(key) => {
					const template = templatesRows.find((item) => item.key.toString() === key.toString())
					if (template) {
						setTargetRowTemplate(template)
					}
				}}
				options={optionsRow}
				label={`${translate('template')}(${translate('oneRow')})`}
			/>
			
			
			<Select
				value={docType || ''}
				onChange={setDocType}
				options={optionsDocTypes}
			/>
			
			<Button
				variant={'outlined'}
				disabled={!targetRowsTemplate || !docType}
				onClick={handleGenerate}
			>
				{translate('generateDocs')}({rowsCount})
			</Button>
		</Paper>
	);
};

