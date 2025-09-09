import React, {ReactNode, useMemo, useState} from 'react';
import {TableView} from "../../client/TableView";
import {BmsTableAppContext} from "./types/appContext";
import {IBmsTable} from "./types/bmsTable";
import {Button} from "@mui/material";

export function BmsTableView<Row, ActionsContext, TableContext>({
																	table,
																	rows,
																	actionsContext,
																	slotSidebar,
																	tableKey,
																	tableContext,
																}: {
	table: IBmsTable<Row, ActionsContext, TableContext>
	rows: Row[]
	actionsContext: ActionsContext
	slotSidebar?: ReactNode
	tableKey: string
	tableContext: TableContext
}) {
	
	const [leId, setLeId] = useState<number>(1)
	
	const appContext: BmsTableAppContext = useMemo(() => {
		return {
			legalEntityId: leId
		}
	}, [leId])
	
	return (
		<>
			<Button
				onClick={() => {
					setLeId((prev)=>{
						return prev === 1 ? 2 : 1
					})
				}}
			>
				{leId}
			</Button>
			<TableView
				table={table}
				rows={rows}
				actionsContext={actionsContext}
				slotSidebar={slotSidebar}
				tableContext={tableContext}
				tableKey={tableKey}
				appContext={appContext}
			/>
		</>
	)
}

