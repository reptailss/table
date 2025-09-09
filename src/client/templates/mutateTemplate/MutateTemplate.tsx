import React, {useCallback, useMemo, useState} from 'react';
import {ITemplateRow} from "@client/templates/types/templateRow";
import {Spinner} from "@client/ui/spinner/Spinner";
import {TemplateType} from "@templates/types/templateType";
import {IMapperTemplateField, ITemplateField} from "@templates/interfaces/templateField";
import {OnSaveDocTemplateGeneratorCb} from "@client/docTemplateGenerator/editor/saveDocTemplate/types/events";
import {TemplateContent} from "@templates/types/templateContent";
import {TemplateDocName} from "@templates/types/templateDocName";
import {LabelsDocTemplateGenerator} from "@client/docTemplateGenerator/editor/types/labels";
import {Input} from '@client/ui/inputs/Input';
import {NameBuilderDocTemplateGenerator} from "@client/docTemplateGenerator/editor/NameBuilderDocTemplateGenerator";
import {Stack, Typography} from "@mui/material";
import {EditorDocTemplateGenerator} from '@client/docTemplateGenerator/editor/EditorDocTemplateGenerator';
import {TemplateOrientation} from "@templates/types/templateOrientation";

import {useSaveTemplate} from "@client/publicHooks/useSaveTemplate";
import {TemplateRowsBuilder} from '@templates/builder/TemplateRowsBuilder';
import {useTranslate} from "@client/publicHooks/useTranslate";
import {useRowColumns} from '@client/publicHooks/useRowColumns';
import {IGroupColumn} from "@columns/interfaces/groupColumn";
import {useTemplatesProvider} from "@client/templates/hooks/useTemplatesProvider";
import {useGroupColumns} from "@client/publicHooks/useGroupColumns";
import {MultiSelect} from "@client/ui/select/MultiSelect";
import {Select} from "@client/ui/select/Select";
import Button from "@mui/material/Button";
import {SelectTemplateOrientation} from "@client/templates/mutateTemplate/SelectTemplateOrientation";
import {useRowCustomColumns} from "@client/publicHooks/useRowCustomColumns";
import {useTemplateManager} from "@client/templates/hooks/useTemplateManager";

export const MutateTemplate = ({
								   initial,
								   onSave,
							   }: {
	initial: {
		templateRow: ITemplateRow<any> | null
		content: TemplateContent | null
		templateDocName: TemplateDocName | null
		templateOrientation: TemplateOrientation | null
		templateType: TemplateType | null
		targetGroupColumns: IGroupColumn<any>[] | null
	} | null
	onSave: () => void
}) => {
	const [name, setName] = useState<string>(initial?.templateRow?.name || '')
	const [description, setDescription] = useState<string | null>(initial?.templateRow?.description || null)
	const [templateDocName, setTemplateDocName] = useState<TemplateDocName>(initial?.templateDocName || [])
	const [templateOrientation, setTemplateOrientation] = useState<TemplateOrientation>(initial?.templateOrientation || 'portrait')
	const [templateType, setTemplateType] = useState<TemplateType | null>(initial?.templateType || null)
	const [selectedTemplateType, setSelectedTemplateType] = useState<TemplateType | null>(initial?.templateType || null)
	const [targetGroupKeys, setTargetGroupKeys] = useState<string[]>(initial?.targetGroupColumns && initial?.targetGroupColumns.length >= 1 ? initial?.targetGroupColumns.map((group) => group.key).sort((a, b) => a.localeCompare(b)) : [])
	
	const templateProvider = useTemplatesProvider()
	const templateManager = useTemplateManager()
	const translate = useTranslate()
	const rowsColumns = useRowColumns()
	const rowCustomColumns = useRowCustomColumns()
	const groupColumns = useGroupColumns()
	
	
	const targetGroupColumns: IGroupColumn<any>[] = useMemo(() => {
		return targetGroupKeys.map((key) => {
			return groupColumns.find((col) => col.key === key)
		}).filter((item) => !!item) as IGroupColumn<any>[]
	}, [targetGroupKeys, groupColumns])
	
	const templateFields: Record<TemplateType, ITemplateField[]> = useMemo(() => {
		return {
			row: TemplateRowsBuilder.buildRowFields(
				templateManager.rowManager,
				translate,
				[...rowsColumns, ...rowCustomColumns]
			),
			rows: TemplateRowsBuilder.buildRowsFields(
				templateManager.rowsManager,
				translate,
				[...rowsColumns, ...rowCustomColumns]
			),
		}
	}, [rowsColumns, rowCustomColumns, translate])
	
	
	const mapperFields: Record<TemplateType, IMapperTemplateField[]> = useMemo(() => {
		return {
			rows: TemplateRowsBuilder.buildRowsMapperFields(
				templateManager.rowsManager,
				translate,
				[...rowsColumns, ...rowCustomColumns],
				targetGroupColumns
			),
			row: TemplateRowsBuilder.buildRowMapperFields(
				templateManager.rowManager,
				translate
			)
		}
	}, [
		rowsColumns,
		rowCustomColumns,
		translate,
		templateManager.rowManager,
		templateManager.rowsManager,
		targetGroupColumns,
	])
	const targetTemplateFields: ITemplateField[] = useMemo(() => {
		if (!templateType || !(templateType in templateFields)) {
			return []
		}
		return templateFields[templateType]
	}, [templateFields, templateType])
	
	const targetTemplateMapperFields: IMapperTemplateField[] = useMemo(() => {
		if (!templateType || !(templateType in mapperFields)) {
			return []
		}
		return mapperFields[templateType]
	}, [mapperFields, templateType])
	
	const groupColumnsOptions: {
		value: string
		label: string
	}[] = useMemo(() => {
		return groupColumns.map((col) => {
			return {
				value: col.key,
				label: translate(col.name)
			}
		})
	}, [groupColumns])
	
	const templateTypes: {
		label: string
		value: TemplateType
	}[] = useMemo(() => {
		return [
			{
				value: 'row',
				label: translate('oneRow')
			},
			{
				value: 'rows',
				label: translate('allRows')
			},
		]
	}, [translate])
	
	const {
		isPending,
		updateTemplate,
		addTemplate,
	} = useSaveTemplate()
	
	const labels: LabelsDocTemplateGenerator = useMemo(() => {
		return {
			addTable: translate('addTable'),
			deleteTable: translate('deleteTable'),
			addColumn: translate('addColumn'),
			deleteColumn: translate('deleteColumn'),
			columnsCount: translate('columnsCount'),
			rowsCount: translate('rowsCount'),
			addRow: translate('addRow'),
			deleteRow: translate('deleteRow'),
			addList: translate('addList'),
			save: translate('save'),
			cancel: translate('cancel'),
			add: translate('add'),
			addDynamicValueHelpMessage: translate('addTemplateDynamicValueOnPressHelpMessage'),
			addGrid: translate('addGrid'),
			deleteGrid: translate('deleteGrid'),
		}
	}, [translate])
	
	const handleSave: OnSaveDocTemplateGeneratorCb = useCallback(async ({
																			rootNodes
																		}) => {
		if (!templateType) {
			return
		}
		if (!initial?.templateRow?.template) {
			const {error} = await addTemplate({
				templateContent: rootNodes,
				name,
				description,
				templateDocName,
				templateType,
				templateOrientation,
				targetGroupKeys,
			})
			if (!error) {
				onSave()
			}
			
		} else {
			const {error} = await updateTemplate({
				templateContent: rootNodes,
				template: initial.templateRow.template,
				name,
				description,
				templateDocName,
				templateType,
				templateOrientation,
			})
			if (!error) {
				onSave()
				
			}
		}
		
		
	}, [
		initial,
		name,
		description,
		templateDocName,
		templateType,
		templateOrientation,
	])
	
	if (!templateType) {
		return (
			<Stack
				gap={3}
				sx={{
					width: {
						xs: '250px',
					},
					padding: '30px 10px 30px',
					backgroundColor: '#fff'
				}}
			>
				<Select
					value={selectedTemplateType || ''}
					onChange={(value) => {
						if (value === 'row') {
							setTargetGroupKeys([])
						}
						setSelectedTemplateType(value as TemplateType)
					}}
					options={templateTypes}
					label={translate('type')}
				
				/>
				{selectedTemplateType === 'rows' && <MultiSelect
                    options={groupColumnsOptions}
                    value={targetGroupKeys}
                    onChange={setTargetGroupKeys}
                    label={translate('groups')}
                />}
				<Button
					disabled={!selectedTemplateType}
					variant={'outlined'}
					sx={{
						textTransform: 'initial'
					}}
					onClick={() => {
						setTemplateType(selectedTemplateType)
					}}
				>
					{translate('next')}
				</Button>
			</Stack>
		)
	}
	return (
		<>
			{isPending && <Spinner
                variant={'overlay'}
            />}
			
			<EditorDocTemplateGenerator
				initialContent={initial?.content || []}
				onSave={handleSave}
				rootTemplateFields={targetTemplateFields}
				mapperTemplateFields={targetTemplateMapperFields}
				labels={labels}
				orientation={templateOrientation}
			>
				{targetGroupColumns?.length >= 1 && <Typography
                    variant={'body2'}
                >
					{translate('groups')} : {targetGroupColumns.map((group) => group.name).join(' - ')}
                </Typography>}
				
				{templateProvider?.enabledOrientation && <SelectTemplateOrientation
                    value={templateOrientation}
                    onChange={setTemplateOrientation}
                />}
				
				<Input
					label={translate('templateName')}
					value={name || ''}
					onChange={(e) => setName(e.target.value)}
					size={'small'}
				/>
				
				{templateProvider?.enabledDescriptionField && <Input
                    label={translate('templateDescription')}
                    value={description || ''}
                    onChange={(e) => setDescription(e.target.value)}
                    size={'small'}
                    multiline
                    rows={4}
                />}
				
				{templateProvider?.enabledDynamicDocName && <Stack
                    gap={'5px'}
                    sx={{
						width: '100%'
					}}
                >
                    <Stack
                        gap={'5px'}
                        direction={'row'}
                        alignItems={'center'}
                        sx={{
							width: '100%'
						}}
                    >

                        <Typography
                            variant={'body2'}
                        >
							{translate('dynamicDocName')}
                        </Typography>
                    </Stack>

                    <NameBuilderDocTemplateGenerator
                        templateName={templateDocName}
                        onChange={setTemplateDocName}
                        rootTemplateFields={targetTemplateFields}
                    />

                </Stack>}
			</EditorDocTemplateGenerator>
		</>
	);
};

