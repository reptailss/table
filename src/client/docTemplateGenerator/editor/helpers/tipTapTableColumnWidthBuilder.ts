import {RootNodeDocTemplateGenerator} from "@client/docTemplateGenerator/types/rootNode";
import {TableNodeDocTemplateGenerator} from "@client/docTemplateGenerator/types/tableNode";

export const tipTapTableColumnWidthBuilder = (
	nodes: RootNodeDocTemplateGenerator[],
	htmlElement: HTMLElement,
) => {
	let tableIndex = -1;
	const tableWidth = getTableWidths(htmlElement)
	if (!tableWidth.length) {
		return nodes
	}
	
	const tableCount = nodes.filter((node) => node.type === 'table').length
	
	if (tableWidth.length !== tableCount) {
		return nodes
	}
	
	return nodes.map((node) => {
		switch (node.type) {
			case "table": {
				tableIndex++
				return transformTableColumnsWidth(node, tableWidth[tableIndex])
			}
		}
		return node
	})
}


const getTableWidths = (htmlElement: HTMLElement,) => {
	const tableWidths: number[][] = []
	const tables = htmlElement.querySelectorAll('table');
	tables.forEach((table) => {
		const rows = table.querySelectorAll('tr');
		if(!rows.length){
			return;
		}
		let maxCellsRow = rows[0]
		let cellsCount = maxCellsRow.querySelectorAll('td, th')?.length || 0
		rows.forEach((row) => {
			const  cells = row.querySelectorAll('td, th')?.length || 0
			if(cells > cellsCount){
				maxCellsRow = row
			}
		})
	
		const widths: number[] = [];
		maxCellsRow.querySelectorAll('td, th').forEach((cell) => {
			const width = cell.getBoundingClientRect().width;
			widths.push(Math.round(width));
		});
		tableWidths.push(widths)
	});
	return tableWidths
}

const transformTableColumnsWidth = (tableNode: TableNodeDocTemplateGenerator, columnsWidth: number[]) => {
	return {
		...tableNode,
		columnWidths: columnsWidth
	}
}