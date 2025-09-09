import React from 'react';
import {CustomColumn} from "@customColumns/types/customColumn";
import {MutateCustomColumnItemCalc} from "@client/customColumns/mutateCustomColumn/calc/MutateCustomColumnItemCalc";
import {MutateCustomColumnItemJoin} from "@client/customColumns/mutateCustomColumn/merge/MutateCustomColumnItemJoin";
import {
	MutateCustomColumnItemStatic
} from "@client/customColumns/mutateCustomColumn/static/MutateCustomColumnItemStatic";
import {
	MutateCustomColumnItemNumberToWord
} from "@client/customColumns/mutateCustomColumn/numberToWord/MutateCustomColumnItemNumberToWord";
import {CustomColumnReference} from "@client/customColumns/types";

interface IProps {
	column: CustomColumn
	onChangeColumn: (customColumn: CustomColumn) => void
	calcReferenceColumns: CustomColumnReference[]
	joinReferenceColumns: CustomColumnReference[]
	numberToWordReferenceColumns: CustomColumnReference[]
}

export const MutateCustomColumnItem = ({
										   column,
										   onChangeColumn,
										   calcReferenceColumns,
										   joinReferenceColumns,
										   numberToWordReferenceColumns,
									   }: IProps) => {
	
	switch (column.type) {
		case "static":
			return (
				<MutateCustomColumnItemStatic
					column={column}
					onChangeColumn={onChangeColumn}
				/>
			)
		
		case "calc":
			return (
				<MutateCustomColumnItemCalc
					column={column}
					referenceColumns={calcReferenceColumns}
					onChangeColumn={onChangeColumn}
				/>
			)
		
		case "string-join":
			return (
				<MutateCustomColumnItemJoin
					column={column}
					referenceColumns={joinReferenceColumns}
					onChangeColumn={onChangeColumn}
				/>
			)

		case "number-to-word" :
			return (
				<MutateCustomColumnItemNumberToWord
					column={column}
					referenceColumns={numberToWordReferenceColumns}
					onChangeColumn={onChangeColumn}
				/>
			)
	}
	
};
