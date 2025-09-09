import React, {useState} from 'react';
import {Editor} from "@tiptap/core";
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import {ToolbarToggleButtonDocTemplateGenerator}
	from "@client/docTemplateGenerator/editor/toolbar/views/ToolbarToggleButtonDocTemplateGenerator";
import ImageIcon from '@mui/icons-material/Image';
import {NodeSelection} from 'prosemirror-state'
import FormatAlignLeftIcon from '@mui/icons-material/FormatAlignLeft'
import FormatAlignCenterIcon from '@mui/icons-material/FormatAlignCenter'
import FormatAlignRightIcon from '@mui/icons-material/FormatAlignRight'
// import MediaLibrary from "@containers/mediaLibrary/MediaLibrary";
import sx from './sx'
import {Modal} from '@client/ui/modal/Modal';


export const ImageToolbarEditorDocTemplateGenerator = ({
														   editor
													   }: {
	editor: Editor
}) => {
	
	const [openMediaLibraryModal, setOpenMediaLibraryModal] = useState(false)
	
	const addImage = (filePath: string) => {
		editor.chain().focus().setImage({src: filePath}).run()
		setOpenMediaLibraryModal(false)
	}
	
	const setImageAlign = (align: 'left' | 'center' | 'right') => {
		const {state, view} = editor
		const {selection} = state
		
		
		if (selection instanceof NodeSelection && selection.node.type.name === 'image') {
			const imagePos = selection.from
			editor
				.chain()
				.focus()
				.command(({tr}) => {
					tr.setNodeMarkup(imagePos, undefined, {
						...selection.node.attrs,
						align,
					})
					view.dispatch(tr)
					return true
				})
				.run()
		}
	}
	
	const handleOpenMediaLibraryModal = () => {
		setOpenMediaLibraryModal(true)
	}
	
	const handleCloseMediaLibraryModal = () => {
		setOpenMediaLibraryModal(false)
	}
	
	return (
		<>
			{openMediaLibraryModal && <Modal
                open={openMediaLibraryModal}
                onClose={handleCloseMediaLibraryModal}
                sx={sx.modal}
            >
                <div></div>
				{/*<MediaLibrary*/}
				{/*    onSelectFile={addImage}*/}
				{/*    fileTypesKeys={FILE_TYPES_KEYS}*/}
				{/*    type={'documents'}*/}
				{/*/>*/}
            </Modal>}
			
			<ToggleButtonGroup>
				<ToolbarToggleButtonDocTemplateGenerator
					onClick={handleOpenMediaLibraryModal}
					value={''}
				>
					<ImageIcon/>
				</ToolbarToggleButtonDocTemplateGenerator>
				
				<ToolbarToggleButtonDocTemplateGenerator
					onClick={() => setImageAlign('left')}
					value={'left'}
				>
					<FormatAlignLeftIcon/>
				</ToolbarToggleButtonDocTemplateGenerator>
				
				<ToolbarToggleButtonDocTemplateGenerator
					onClick={() => setImageAlign('center')}
					value={'center'}
				>
					<FormatAlignCenterIcon/>
				</ToolbarToggleButtonDocTemplateGenerator>
				
				<ToolbarToggleButtonDocTemplateGenerator
					onClick={() => setImageAlign('right')}
					value={'right'}
				>
					<FormatAlignRightIcon/>
				</ToolbarToggleButtonDocTemplateGenerator>
			</ToggleButtonGroup>
		</>
	);
};
