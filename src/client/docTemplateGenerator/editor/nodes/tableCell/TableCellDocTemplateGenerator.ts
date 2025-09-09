import {TableCell} from "@tiptap/extension-table-cell";


export const TableCellDocTemplateGenerator = TableCell.extend({
   //@ts-ignore
    addCommands() {
        return {
            mergeCellsIfNotContext: () => ({commands, state}) => {
                const {$from, $to} = state.selection;

                const rowStart = $from.pos;
                const rowEnd = $to.pos;

                const cellsToMerge = state.doc.nodesBetween(rowStart, rowEnd, (node, pos) => {
                    if (node.type.name === 'tableCell') {
                        return node;
                    }
                });
                if(!cellsToMerge){
                    return commands.mergeCells();
                }
                for (const cell of cellsToMerge) {
                    const parentRow = cell.parent;
                    const hasTemplateContext = parentRow.attrs.templateContext;

                    if (hasTemplateContext) {
                        return false;
                    }
                }

                return commands.mergeCells();
            },
        };
    },
})