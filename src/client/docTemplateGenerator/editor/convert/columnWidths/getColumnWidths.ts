import {TipTapTableNodeDocTemplateGenerator} from "@client/docTemplateGenerator/editor/types/tipTap/table";
import {DOC_TEMPLATE_GENERATOR_MIN_WIDTH_COL} from "@client/docTemplateGenerator/editor/constants";

export const getColumnWidthsFromTipTapDocTemplateGenerator = (
	tipTapTable: TipTapTableNodeDocTemplateGenerator,
): number[] => {
	if (!tipTapTable?.content?.length) {
		return []
	}
	const map: Record<string, number | null> = {}
	tipTapTable.content.forEach((row) => {
		if (row?.content?.length >= 1) {
			row.content.forEach((col, index) => {
				
				if (
					!col.attrs?.colwidth?.length
				) {
					if (!(index in map)) {
						map[index] = null
					}
					
					return
				}
				const colWidth = col.attrs.colwidth[0]
				
				if (!map[index]) {
					map[index] = colWidth
					return
				}
				const value = map[index]
				if (value && value < colWidth) {
					return;
				}
				
				map[index] = colWidth
			})
		}
	})
	
	const indexes = Object.keys(map)
	if (!indexes?.length) {
		return []
	}
	return indexes.sort((a, b) => Number(a) - Number(b)).map((index) => {
		if (
			!(index in map) ||
			!map[index]
		) {
			return DOC_TEMPLATE_GENERATOR_MIN_WIDTH_COL
		}
		return map[index] as number
	})
}