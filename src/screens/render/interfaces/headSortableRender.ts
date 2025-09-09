import {ReactNode} from 'react'
import {IHeadColumn} from "@columns/interfaces/headColumn";


export type HeadSortableValueRenderView<Row> = (props: {
	headColumn: IHeadColumn<Row>
	headColumnIndex: number
}) => ReactNode