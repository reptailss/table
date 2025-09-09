import {Node, ResolvedPos} from 'prosemirror-model';
import {Selection, SelectionRange, TextSelection} from 'prosemirror-state';

import {Column} from './column';
import {ColumnBlock} from './column-block';
import type {Predicate} from './utils';
import {findParentNodeClosestToPos} from './utils';

type Mutable<T> = {
	-readonly [k in keyof T]: T[k];
};

export class ColumnSelection extends Selection {
	constructor(selection: Selection) {
		const {$from, $to} = selection;
		super($from, $to);
		this._$from = $from;
		this._$to = $to;
	}
	
	_$from: ResolvedPos;
	_$to: ResolvedPos;
	
	override get $from() {
		return this._$from;
	}
	
	override get $to() {
		return this._$to;
	}
	
	map() {
		return this;
	}
	
	override content() {
		return this.$from.doc.slice(this.from, this.to, true);
	}
	
	eq(other: Selection): boolean {
		return other instanceof ColumnSelection && other.anchor == this.anchor;
	}
	
	toJSON(): any {
		return {type: 'column', from: this.from, to: this.to};
	}
	
	expandSelection(doc: Node) {
		const where: Predicate = ({pos, node}) => {
			if (node.type.name === Column.name) {
				return true;
			}
			return doc.resolve(pos).depth <= 0;
		};
		const fromMatch  = findParentNodeClosestToPos(this.$from, where)
		if(!fromMatch ){
			return
		}
		const {pos: fromPos} = fromMatch
		this._$from = doc.resolve(fromPos);
		
		const toMatch  = findParentNodeClosestToPos(
			this.$to,
			where
		);
		if(!toMatch ){
			return;
		}
		const {pos: toPos, node: toNode} = toMatch
		this._$to = doc.resolve(toPos + toNode.nodeSize);
		
		if (this.getFirstNode()?.type.name === ColumnBlock.name) {
			const offset = 2;
			this._$from = doc.resolve(this.$from.pos + offset);
			this._$to = doc.resolve(this.$to.pos + offset);
		}
		
		const mutableThis = this as Mutable<ColumnSelection>;
		mutableThis.$anchor = this._$from;
		mutableThis.$head = this._$to;
		mutableThis.ranges = [new SelectionRange(this._$from, this._$to)];
	}
	
	/// Create a node selection from non-resolved positions.
	static create(doc: Node, from: number, to: number) {
		const $from = doc.resolve(from);
		const $to = doc.resolve(to);
		const selection = new TextSelection($from, $to);
		return new ColumnSelection(selection);
	}
	
	getFirstNode() {
		return this.content().content.firstChild;
	}
}
