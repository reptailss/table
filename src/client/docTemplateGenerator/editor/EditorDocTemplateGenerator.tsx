import React, {ReactNode, useMemo, useRef} from "react";
import {EditorContent, useEditor} from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import TextAlign from "@tiptap/extension-text-align";
import TextStyle from "@tiptap/extension-text-style";
import Underline from "@tiptap/extension-underline";
import {TableHeader} from "@tiptap/extension-table-header";
import {
	getMentionNodeDocTemplateGenerator
} from "@client/docTemplateGenerator/editor/nodes/mention/MentionNodeDocTemplateGenerator";
import {RootNodeDocTemplateGenerator} from "@client/docTemplateGenerator/types/rootNode";
import {
	rootNodesToDocTipTapDocTemplateGenerator
} from "@client/docTemplateGenerator/editor/convert/rootNodesToDocTipTap";
import {
	SaveEditorDocTemplateGenerator
} from "@client/docTemplateGenerator/editor/saveDocTemplate/SaveEditorDocTemplateGenerator";
import {OnSaveDocTemplateGeneratorCb} from "@client/docTemplateGenerator/editor/saveDocTemplate/types/events";
import Box from "@mui/material/Box";
import {
	TableRowNodeDocTemplateGenerator
} from "@client/docTemplateGenerator/editor/nodes/tableRow/TableRowNodeDocTemplateGenerator";
import {
	ToolbarEditorDocTemplateGenerator
} from "@client/docTemplateGenerator/editor/toolbar/ToolbarEditorDocTemplateGenerator";
import {Stack, Typography} from "@mui/material";
import './styles.css'
import './tableStyles.css'
import './mentionStyles.css'

import {
	MapperTemplateFieldsDocTemplateGenerator,
	TemplateFieldDocTemplateGenerator
} from "@client/docTemplateGenerator/types/templates";
import {
	TableCellDocTemplateGenerator
} from "@client/docTemplateGenerator/editor/nodes/tableCell/TableCellDocTemplateGenerator";
import {LabelsDocTemplateGenerator} from "@client/docTemplateGenerator/editor/types/labels";
import {
	TipTapTableNodeDocTemplateGenerator
} from "@client/docTemplateGenerator/editor/nodes/table/TableNodeDocTemplateGenerator";
import InfoIcon from '@mui/icons-material/Info';
import {
	ImageNodeDocTemplateGenerator
} from "@client/docTemplateGenerator/editor/nodes/images/ImageNodeDocTemplateGenerator";
import {ColumnsExtension} from "@client/docTemplateGenerator/editor/nodes/columns/columns";


const editorPaperPortraitSx = {
	width: '655px',
	background: 'white',
};

const editorPaperLandscapeSx = {
	width: '1000px',
	background: 'white',
	
	
};

const sxWrapper = {
	padding: '80px 53px',
	boxShadow: '0 0 10px rgba(0, 0, 0, 0.2)',
	border: '1px solid #ccc',
	margin: '0 auto',
}

interface Props {
	initialContent?: RootNodeDocTemplateGenerator[]
	onSave: OnSaveDocTemplateGeneratorCb
	rootTemplateFields: TemplateFieldDocTemplateGenerator[]
	mapperTemplateFields: MapperTemplateFieldsDocTemplateGenerator[]
	labels: LabelsDocTemplateGenerator
	children?: ReactNode
	orientation: 'portrait' | 'landscape'
}


export const EditorDocTemplateGenerator = ({
											   initialContent,
											   onSave,
											   rootTemplateFields,
											   mapperTemplateFields,
											   labels,
											   children,
											   orientation,
											   
										   }: Props) => {
	
	const editorRef = useRef<HTMLDivElement>(null);
	
	const content = useMemo(() => {
		return rootNodesToDocTipTapDocTemplateGenerator({
			rootNodes: initialContent || [],
			mapperTemplateFields,
			rootTemplateFields,
		})
	}, [initialContent, rootTemplateFields, mapperTemplateFields])
	
	const editor = useEditor({
		extensions: [
			StarterKit.configure({
				heading: {
					levels: [1, 2, 3, 4, 5, 6]
				}
			}),
			TipTapTableNodeDocTemplateGenerator,
			TableCellDocTemplateGenerator,
			TableHeader,
			TextAlign.configure({
				types: ['paragraph', 'heading']
			}),
			TextStyle,
			Underline,
			getMentionNodeDocTemplateGenerator({
				rootTemplateFields,
			}),
			TableRowNodeDocTemplateGenerator,
			ImageNodeDocTemplateGenerator,
			ColumnsExtension,
		],
		content,
	})
	
	if (!editor) {
		return null
	}
	
	return (
		<Stack
			gap={3}
			sx={{
				padding: '15px 10px 30px',
				backgroundColor:'#fff',
				position:'relative',
				overflowY: 'auto',
				maxHeight:'95vh',
				maxWidth:'98vw',
				overflowX:'auto'
			}}
		>
			<ToolbarEditorDocTemplateGenerator
				editor={editor}
				mapperTemplateFields={mapperTemplateFields}
				labels={labels}
			/>
			
			<Typography
				variant={'caption'}
				sx={{
					width: '100%',
					display: 'flex',
					alignItems: 'center',
					gap: 1,
					paddingBottom:'10px'
				}}
			>
				
				<InfoIcon/> {labels.addDynamicValueHelpMessage}
			</Typography>
			
			{children && children}
			
			<Box
				sx={sxWrapper}
			>
				<Box
					sx={orientation === 'portrait' ? editorPaperPortraitSx : editorPaperLandscapeSx}
					className={'full-width-table'}
					
				>
					<EditorContent
						editor={editor}
						ref={editorRef}
					/>
				</Box>
			</Box>
			
			<SaveEditorDocTemplateGenerator
				editor={editor}
				onSave={onSave}
				label={labels.save}
				editorRef={editorRef}
			/>
		</Stack>
	);
};
