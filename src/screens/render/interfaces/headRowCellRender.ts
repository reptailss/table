import {ReactNode} from 'react'

import {IHeadColumn} from "@columns/interfaces/headColumn";


export type HeadRowCellRenderView<Row> = (props: {
	headColumn: IHeadColumn<Row>
	headColumnIndex: number
}) => ReactNode