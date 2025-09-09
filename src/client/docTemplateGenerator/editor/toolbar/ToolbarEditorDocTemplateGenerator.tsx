import React from 'react';
import {MarksToolbarEditorDocTemplateGenerator}
	from "@client/docTemplateGenerator/editor/toolbar/marks/MarksToolbarEditorDocTemplateGenerator";
import {Editor} from "@tiptap/core";
import {Stack} from "@mui/material";
import {HeadingToolbarEditorDocTemplateGenerator}
	from "@client/docTemplateGenerator/editor/toolbar/heading/HeadingToolbarEditorDocTemplateGenerator";
import {AlignmentEditorDocTemplateGenerator}
	from "@client/docTemplateGenerator/editor/toolbar/alignment/AlignmentEditorDocTemplateGenerator";
import {TableToolbarEditorDocTemplateGenerator}
	from "@client/docTemplateGenerator/editor/toolbar/table/TableToolbarEditorDocTemplateGenerator";
import {MapperTemplateFieldsDocTemplateGenerator} from "@client/docTemplateGenerator/types/templates";
import {LabelsDocTemplateGenerator} from "@client/docTemplateGenerator/editor/types/labels";
import Paper from "@mui/material/Paper";
import {ImageToolbarEditorDocTemplateGenerator}
	from "@client/docTemplateGenerator/editor/toolbar/image/ImageToolbarEditorDocTemplateGenerator";
import {ColumnsToolbarEditorDocTemplateGenerator}
	from "@client/docTemplateGenerator/editor/toolbar/columns/ColumnsToolbarEditorDocTemplateGenerator";


const sxRoot = {
	position: {
		lg:'sticky'
	},
	top: {
		lg:'15px'
	},
	left:{
		lg:0
	},
	zIndex: 55,
	padding: '10px',
	border: '1px solid gray',
}


export const ToolbarEditorDocTemplateGenerator = ({
													  editor,
													  mapperTemplateFields,
													  labels
												  }: {
	editor: Editor
	mapperTemplateFields: MapperTemplateFieldsDocTemplateGenerator[]
	labels: LabelsDocTemplateGenerator
}) => {
	return (
		<Paper
			sx={sxRoot}
			elevation={0}
		>
			<Stack
				gap={1}
				direction={'row'}
				flexWrap={'wrap'}
				alignItems={'center'}
			>
				<Stack
					gap={1}
					direction={{
						xs:'column',
						lg:'row'
					}}
					flexWrap={'wrap'}
				>
					<MarksToolbarEditorDocTemplateGenerator
						editor={editor}
					/>
					
					<HeadingToolbarEditorDocTemplateGenerator
						editor={editor}
					/>
					
					<AlignmentEditorDocTemplateGenerator
						editor={editor}
					/>
				
				</Stack>
				
				
				<ColumnsToolbarEditorDocTemplateGenerator
					editor={editor}
					labels={labels}
				/>
				
				<ImageToolbarEditorDocTemplateGenerator
					editor={editor}
				/>
				
				
				<TableToolbarEditorDocTemplateGenerator
					editor={editor}
					mapperTemplateFields={mapperTemplateFields}
					labels={labels}
				/>
			
			</Stack>
		</Paper>
	);
};
