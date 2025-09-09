import {ReactNode} from "react";
import {OperationValues} from "@operations/types/operationValues";

export type RowsOperationsValuesRenderView = (props: {
	values: OperationValues
	hasEmptyCell: boolean
	operationKey:string
}) => ReactNode