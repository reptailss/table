import TiptapTable from "@tiptap/extension-table";
import {DOC_TEMPLATE_GENERATOR_MIN_WIDTH_COL} from "@client/docTemplateGenerator/editor/constants";




export const TipTapTableNodeDocTemplateGenerator = TiptapTable.configure({
	resizable: true,
	allowTableNodeSelection: false,
	lastColumnResizable: false,
	cellMinWidth: DOC_TEMPLATE_GENERATOR_MIN_WIDTH_COL,
	
})


export const ExcelTipTapTableNodeDocTemplateGenerator = TiptapTable.configure({
	resizable: true,
	allowTableNodeSelection: false,
	lastColumnResizable: true,
	cellMinWidth: DOC_TEMPLATE_GENERATOR_MIN_WIDTH_COL,
	
})