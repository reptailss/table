import {ReactNode} from "react";


export type CheckboxSelectedRowRenderView<Row> = (props: {
	row: Row
	rowIndex: number
}) => ReactNode;