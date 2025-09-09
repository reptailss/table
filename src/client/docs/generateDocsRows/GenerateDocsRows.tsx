import React, {useMemo, useState} from 'react';
import {SxStyle} from "@sx";
import {Spinner} from "@client/ui/spinner/Spinner";
import Paper from '@mui/material/Paper';
import {Select} from "@client/ui/select/Select";
import {useTargetRowsTemplate} from "@client/publicHooks/useTargetRowsTemplate";
import {useSetTargetRowsTemplate} from "@client/publicHooks/useSetTargetRowsTemplate";
import {useTranslate} from "@client/publicHooks/useTranslate";
import {Button} from "@mui/material";
import {useRowsGenerateDoc} from "@client/publicHooks/useRowsGenerateDoc";
import {useDocTypes} from "@client/publicHooks/useDocTypes";
import {useAllTemplatesRows} from "@client/templates/hooks/useAllTemplatesRows";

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

export const GenerateDocsRows = ({onGenerate}: {
	onGenerate: () => void,
}) => {
	
	const docTypes = useDocTypes()
	const [docType, setDocType] = useState<string | null>(docTypes.length >= 1 ? docTypes[0] : null)
	const targetRowsTemplate = useTargetRowsTemplate()
	const setTargetRowsTemplate = useSetTargetRowsTemplate()
	const templatesRows = useAllTemplatesRows()
	const translate = useTranslate()
	
	const {
		generateDoc,
		isPending,
	} = useRowsGenerateDoc()
	
	const optionsRows = useMemo(() => {
		if (!templatesRows.length) {
			return []
		}
		return templatesRows
			.filter((item) => item.templateType === 'rows')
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
		const {error} = await generateDoc(docType)
		if (error) {
			return
		}
		onGenerate()
	}
	return (
		<Paper
			sx={sx}
		>
			
			{isPending && <Spinner variant={'overlay'}/>}
			
			<Select
				value={targetRowsTemplate?.key?.toString() || ''}
				onChange={(key) => {
					const template = templatesRows.find((item) => item.key.toString() === key.toString())
					if (template) {
						setTargetRowsTemplate(template)
					}
				}}
				options={optionsRows}
				label={`${translate('template')}(${translate('allRows')})`}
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
				{translate('generateDoc')}
			</Button>
		</Paper>
	);
};

