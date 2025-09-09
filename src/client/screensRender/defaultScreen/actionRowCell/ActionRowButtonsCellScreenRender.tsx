import {ActionRowButtonsCellRenderView} from "@screens/render/interfaces/rowCellRender";
import Stack from "@mui/material/Stack";
import {IconButton} from "@mui/material";
import {EditIconSvg} from "@client/icons/EditIconSvg";
import {DeleteIconSvg} from "@client/icons/DeleteIconSvg";
import {ActionIconSvg} from "@client/icons/ActionIconSvg";
import {InfoIconSvg} from "@client/icons/InfoIconSvg";
import {HistoryIconSvg} from "@client/icons/HistoryIconSvg";
import {useRowField} from "@client/publicHooks/useRowField";
import {useTranslate} from "@client/publicHooks/useTranslate";
import {useTableContext} from "@client/publicHooks/useTableContext";
import {useAppContext} from "@client/publicHooks/useAppContext";
import {useActionsContext} from "@client/publicHooks/useActionsContext";
import {useSetIsLoadingTable} from "@client/publicHooks/useSetIsLoadingTable";
import {useShowError} from "@client/publicHooks/useShowError";

const Icon = ({icon}: {
	icon: 'edit' | 'delete' | 'history' | 'info' | null
}) => {
	switch (icon) {
		case 'edit':
			return <EditIconSvg/>
		case 'delete':
			return <DeleteIconSvg/>
		case 'history':
			return <HistoryIconSvg/>
		case 'info':
			return <InfoIconSvg/>
		
		default:
			return <ActionIconSvg/>
	}
}

export const ActionRowButtonsCellScreenRender: ActionRowButtonsCellRenderView<any, any, any, any> = ({
																											   row,
																											   rowIndex,
																											   rowActionColumnIndex,
																											   actionButtons,
																										   }) => {
	
	const translate = useTranslate()
	const rowField = useRowField()
	const tableContext = useTableContext()
	const appContext = useAppContext()
	const actionsContext = useActionsContext()
	const setIsLoadingTable = useSetIsLoadingTable()
	const showError = useShowError()
	
	return (
		<Stack
			gap={1}
			direction={'row'}
			justifyContent={'flex-end'}
			alignItems={'center'}
		>
			{actionButtons.map((action, index) => {
				if (action.ActionButtonRender) {
					return (
						<action.ActionButtonRender
							row={row}
							key={index}
							rowIndex={rowIndex}
							actionButton={action}
							rowActionColumnIndex={rowActionColumnIndex}
						/>
					)
				}
				return (
					<IconButton
						key={index}
						title={action.tooltip ? translate(action.tooltip) : undefined}
						onClick={async () => {
							try {
								setIsLoadingTable(true)
								await action.run({
									row,
									rowIndex,
									rowField,
									actionsContext: actionsContext,
									tableContext,
									appContext
								})
								setIsLoadingTable(false)
							} catch (error) {
								showError(error)
								console.error(error)
								setIsLoadingTable(false)
							}
						}}
					>
						<Icon
							icon={action.icon}
						/>
					</IconButton>
				)
			})}
		</Stack>
	)
};

