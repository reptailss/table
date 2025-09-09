import type {CommandProps} from '@tiptap/core';
import {mergeAttributes, Node} from '@tiptap/core';
import type {Node as ProseMirrorNode, NodeType} from 'prosemirror-model';
import {NodeSelection} from 'prosemirror-state';

import {Column} from './column';
import {ColumnSelection} from './column-selection';
import type {Predicate} from './utils';
import {buildColumn, buildColumnBlock, buildNColumns, findParentNodeClosestToPos,} from './utils';

declare module '@tiptap/core' {
	interface Commands<ReturnType> {
		columnBlock: {
			setColumns: (columns: number) => ReturnType;
			insertColumns: (columns: number) => ReturnType;
			unsetColumns: () => ReturnType;
			deleteColumns: () => ReturnType;
		};
	}
}

export interface ColumnBlockOptions {
	nestedColumns: boolean;
	columnType: Node;
}

export const ColumnBlock = Node.create<ColumnBlockOptions>({
	name: 'columnBlock',
	group: 'block',
	content: 'column{2,}',
	isolating: true,
	selectable: true,
	
	addOptions() {
		return {
			nestedColumns: false,
			columnType: Column,
		};
	},
	
	parseHTML() {
		return [{tag: `div[data-type="${this.name}"]`}];
	},
	
	renderHTML({HTMLAttributes}) {
		const attrs = mergeAttributes(HTMLAttributes, {
			'data-type': this.name,
			class: 'column-block',
		});
		return ['div', attrs, 0];
	},
	
	addCommands() {
		const unsetColumns =
			() =>
				({tr, dispatch}: CommandProps) => {
					try {
						if (!dispatch) {
							return;
						}
						
						const pos = tr.selection.$from;
						const where: Predicate = ({node}) => {
							if (!this.options.nestedColumns && node.type == this.type) {
								return true;
							}
							return node.type == this.type;
						};
						const firstAncestor = findParentNodeClosestToPos(pos, where);
						if (!firstAncestor) {
							return;
						}
						
						let nodes: Array<ProseMirrorNode> = [];
						firstAncestor.node.descendants((node, _, parent) => {
							if (parent?.type.name === Column.name) {
								nodes.push(node);
							}
						});
						nodes = nodes.reverse().filter((node) => node.content.size > 0);
						
						const resolvedPos = tr.doc.resolve(firstAncestor.pos);
						const sel = new NodeSelection(resolvedPos);
						
						tr = tr.setSelection(sel);
						nodes.forEach((node) => (tr = tr.insert(firstAncestor.pos, node)));
						tr = tr.deleteSelection();
						return dispatch(tr);
					} catch (error) {
						console.error(error);
					}
				};
		
		const setColumns =
			(n: number, keepContent = false) =>
				({tr, dispatch}: CommandProps) => {
					try {
						const {doc, selection} = tr;
						if (!dispatch) {
							return;
						}
						
						const sel = new ColumnSelection(selection);
						sel.expandSelection(doc);
						
						const {openStart, openEnd} = sel.content();
						if (openStart !== openEnd) {
							console.warn('failed depth check');
							return;
						}
						
						let columnBlock;
						if (keepContent) {
							const content = sel.content().toJSON();
							const firstColumn = buildColumn(content);
							const otherColumns = buildNColumns(n - 1);
							columnBlock = buildColumnBlock({
								content: [firstColumn, ...otherColumns],
							});
						} else {
							const columns = buildNColumns(n);
							columnBlock = buildColumnBlock({content: columns});
						}
						const newNode = doc.type.schema.nodeFromJSON(columnBlock);
						if (newNode === null) {
							return;
						}
						
						const parent = sel.$anchor.parent.type;
						const canAcceptColumnBlockChild = (par: NodeType) => {
							if (!par.contentMatch.matchType(this.type)) {
								return false;
							}
							
							if (!this.options.nestedColumns && par.name === Column.name) {
								return false;
							}
							
							return true;
						};
						if (!canAcceptColumnBlockChild(parent)) {
							console.warn('content not allowed');
							return;
						}
						
						tr = tr.setSelection(sel);
						tr = tr.replaceSelectionWith(newNode, false);
						return dispatch(tr);
					} catch (error) {
						console.error(error);
					}
				};
		
		const deleteColumns =
			() =>
				({tr, dispatch}: CommandProps) => {
					const pos = tr.selection.$from;
					const where: Predicate = ({node}) => node.type === this.type;
					const ancestor = findParentNodeClosestToPos(pos, where);
					if (!ancestor) return false;
					
					if (!dispatch) {
						return true;
					}
					
					const resolvedPos = tr.doc.resolve(ancestor.pos);
					const sel = new NodeSelection(resolvedPos);
					
					tr = tr.setSelection(sel);
					tr = tr.deleteSelection();
					dispatch(tr);
					return true;
				};
		
		return {
			unsetColumns,
			setColumns,
			deleteColumns,
		};
	},
});
