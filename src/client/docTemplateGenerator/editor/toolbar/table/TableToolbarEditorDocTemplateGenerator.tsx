import React from 'react';
import {Editor} from "@tiptap/core";
import {
	MergeTableToolbarEditorDocTemplateGenerator
} from "@client/docTemplateGenerator/editor/toolbar/table/MergeTableToolbarEditorDocTemplateGenerator";
import {
	CreateTableToolbarEditorDocTemplateGenerator
} from "@client/docTemplateGenerator/editor/toolbar/table/CreateTableToolbarEditorDocTemplateGenerator";
import {ButtonGroup, Stack, ToggleButtonGroup} from "@mui/material";
import {
	SplitTableToolbarEditorDocTemplateGenerator
} from "@client/docTemplateGenerator/editor/toolbar/table/SplitTableToolbarEditorDocTemplateGenerator";
import {
	AddTemplateRowTableToolbarEditorDocTemplateGenerator
} from "@client/docTemplateGenerator/editor/toolbar/table/AddTemplateRowTableToolbarEditorDocTemplateGenerator";
import {MapperTemplateFieldsDocTemplateGenerator} from "@client/docTemplateGenerator/types/templates";
import {
	AddRowTableToolbarEditorDocTemplateGenerator
} from "@client/docTemplateGenerator/editor/toolbar/table/AddRowTableToolbarEditorDocTemplateGenerator";
import {
	AddColTableToolbarEditorDocTemplateGenerator
} from "@client/docTemplateGenerator/editor/toolbar/table/AddColTableToolbarEditorDocTemplateGenerator";
import {
	DeleteColTableToolbarEditorDocTemplateGenerator
} from "@client/docTemplateGenerator/editor/toolbar/table/DeleteColTableToolbarEditorDocTemplateGenerator";
import {
	DeleteRowTableToolbarEditorDocTemplateGenerator
} from "@client/docTemplateGenerator/editor/toolbar/table/DeleteRowTableToolbarEditorDocTemplateGenerator";
import {LabelsDocTemplateGenerator} from "@client/docTemplateGenerator/editor/types/labels";
import {
	DeleteTableToolbarEditorDocTemplateGenerator
} from "@client/docTemplateGenerator/editor/toolbar/table/DeleteTableToolbarEditorDocTemplateGenerator";


export const TableToolbarEditorDocTemplateGenerator = ({
														   editor,
														   mapperTemplateFields,
														   labels,
														   disableDeleteTable
													   }: {
	editor: Editor
	mapperTemplateFields: MapperTemplateFieldsDocTemplateGenerator[]
	labels: LabelsDocTemplateGenerator
	disableDeleteTable?: boolean
}) => {
	return (
		<Stack
			gap={3}
		>
			<Stack
				gap={1}
				direction={'row'}
				alignItems={'center'}
				justifyContent={'space-between'}
				sx={{
					width: '100%'
				}}
				flexWrap={'wrap'}
			>
				<ButtonGroup
					variant={'text'}
					sx={{
						flexWrap:'wrap'
					}}
				>
					
					<CreateTableToolbarEditorDocTemplateGenerator
						editor={editor}
						labels={labels}
					/>
					
					{!disableDeleteTable && <>
                       
                        <DeleteTableToolbarEditorDocTemplateGenerator
                            editor={editor}
                            label={labels.deleteTable}
                        />
                    </>}
					
					
					<AddColTableToolbarEditorDocTemplateGenerator
						editor={editor}
						label={labels.addColumn}
					/>
					<DeleteColTableToolbarEditorDocTemplateGenerator
						editor={editor}
						label={labels.deleteColumn}
					/>
					
					<AddRowTableToolbarEditorDocTemplateGenerator
						editor={editor}
						label={labels.addRow}
					/>
					<DeleteRowTableToolbarEditorDocTemplateGenerator
						editor={editor}
						label={labels.deleteRow}
					/>
					
					{mapperTemplateFields?.length >= 1 &&
                        <AddTemplateRowTableToolbarEditorDocTemplateGenerator
                            mapperTemplateFields={mapperTemplateFields}
                            editor={editor}
                            labels={labels}
                        />}
				</ButtonGroup>
				
				
				<ToggleButtonGroup>
					<MergeTableToolbarEditorDocTemplateGenerator
						editor={editor}
					/>
					
					<SplitTableToolbarEditorDocTemplateGenerator
						editor={editor}
					/>
				</ToggleButtonGroup>
			
			</Stack>
		</Stack>
	);
};

