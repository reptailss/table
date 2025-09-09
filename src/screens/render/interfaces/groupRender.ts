import {ReactNode} from 'react'
import {IGroupRow} from "@groupsManager/interfaces/groupRow";


export type GroupRenderView<Row> = (props: {
	groupRow: IGroupRow<Row>
	groupRowIndex: number
}) => ReactNode