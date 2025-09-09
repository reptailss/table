import React, {useCallback, useContext, useMemo, useState} from 'react';
import {Spinner} from "@client/ui/spinner/Spinner";
import {CustomColumn} from "@customColumns/types/customColumn";
import {Button, Paper} from "@mui/material";
import {useTranslate} from "@client/publicHooks/useTranslate";
import sx from './sx'
import {MutateCustomColumnItem} from "@client/customColumns/mutateCustomColumn/customColumns/MutateCustomColumnItem";
import {MutateAddCustomColumns} from "@client/customColumns/mutateCustomColumn/customColumns/MutateAddCustomColumns";
import {useRowColumns} from '@client/publicHooks/useRowColumns';
import {CustomColumnReference, CustomColumnRow} from "@client/customColumns/types";
import {CustomColumnsProviderContextValue, CustomColumnsRowContextValue} from "@client/context";
import {SettingsCustomColumn} from "@client/customColumns/mutateCustomColumn/settings/SettingsCustomColumn";
import {CustomColumnSettings} from "@customColumns/types/settings";
import {Input} from "@client/ui/inputs/Input";
import {useSaveCustomColumn} from '@client/publicHooks/useSaveCustomColumn';
import {FieldsMatcher} from "@fields/helper/FieldsMatcher";

export const MutateCustomColumn = ({
									   initial,
									   onSave,
								   }: {
	initial: CustomColumnRow<any> | null
	onSave: () => void
}) => {
	const [column, setColumn] = useState<CustomColumn | null>(initial?.customColumn || null)
	const [name, setName] = useState<string>(initial?.name || '')
	const rowsColumns = useRowColumns()
	const customColumnsRows = useContext(CustomColumnsRowContextValue)
	const translate = useTranslate()
	const customColumnsProvider = useContext(CustomColumnsProviderContextValue)
	const {
		addColumn,
		updateColumn,
		isPending,
	} = useSaveCustomColumn()
	
	const handleSave = async () => {
		if (!column || !customColumnsProvider) {
			return
		}
		if (initial) {
			await updateColumn({
				customColumn: column,
				name,
				key: initial.key,
				column: initial.column,
			})
		} else {
			await addColumn({
				customColumn: column,
				name,
			})
		}
		onSave()
	}
	
	const numberBaseReferenceColumns: CustomColumnReference[] = useMemo(() => {
		return rowsColumns.filter((col) => {
			return col.showInCustomColumns && FieldsMatcher.isNumber(col.rowCellField)
		}).map((col) => {
			return {
				key: col.key,
				name: translate(col.name),
			}
		})
	}, [rowsColumns])
	
	const baseReferenceColumns: CustomColumnReference[] = useMemo(() => {
		return rowsColumns.filter((col) => {
			return col.showInCustomColumns
		}).map((col) => {
			return {
				key: col.key,
				name: translate(col.name),
			}
		})
	}, [rowsColumns])
	
	
	const calcReferenceColumns: CustomColumnReference[] = useMemo(() => {
		if (!customColumnsRows?.length) {
			return numberBaseReferenceColumns
		}
		const columns = customColumnsRows.filter((col) => {
			return col.customColumn.type === 'static' && col.customColumn.value_type === 'number'
		})
		if (!columns.length) {
			return numberBaseReferenceColumns
		}
		return [
			...numberBaseReferenceColumns,
			...columns.map((col) => {
				return {
					key: col.key,
					name: col.name,
				}
			})
		]
	}, [numberBaseReferenceColumns, customColumnsRows])
	
	
	const joinReferenceColumns: CustomColumnReference[] = useMemo(() => {
		if (!customColumnsRows?.length) {
			return baseReferenceColumns
		}
		const columns = customColumnsRows.filter((col) => {
			return col.customColumn.type === 'static' ||
				col.customColumn.type === 'calc'
		})
		if (!columns.length) {
			return baseReferenceColumns
		}
		return [
			...baseReferenceColumns,
			...columns.map((col) => {
				return {
					key: col.key,
					name: col.name,
				}
			})
		
		]
	}, [baseReferenceColumns, customColumnsRows])
	
	
	const numberToWordReferenceColumns: CustomColumnReference[] = useMemo(() => {
	
		if (!customColumnsRows?.length) {
			return numberBaseReferenceColumns
		}
		const columns = customColumnsRows.filter((col) => {
			return col.customColumn.type === 'calc' || (
				col.customColumn.type === 'static' && col.customColumn.value_type === 'number'
			)
		})
		if (!columns.length) {
			return numberBaseReferenceColumns
		}
		return [
			...numberBaseReferenceColumns,
			...columns.map((col) => {
				return {
					key: col.key,
					name: col.name,
				}
			})
		]
	}, [numberBaseReferenceColumns, customColumnsRows])
	
	const onChangeSettings = useCallback((settings: CustomColumnSettings) => {
		setColumn((prev) => {
			if (!prev) {
				return null
			}
			return {
				...prev,
				settings
			}
		})
	}, [])
	
	if (!column) {
		return (
			<MutateAddCustomColumns
				onAddColumn={setColumn}
			/>
		)
	}
	return (
		<Paper
			elevation={4}
			sx={sx.root}
		>
			{isPending && <Spinner
                variant={'overlay'}
            />}
			
			<Input
				label={translate('name')}
				value={name}
				onChange={(e) => {
					setName(e.target.value)
				}}
				size={'small'}
			/>
			
			
			<MutateCustomColumnItem
				column={column}
				onChangeColumn={setColumn}
				calcReferenceColumns={calcReferenceColumns}
				joinReferenceColumns={joinReferenceColumns}
				numberToWordReferenceColumns={numberToWordReferenceColumns}
			
			/>
			
			<SettingsCustomColumn
				onChangeSettings={onChangeSettings}
				settings={column.settings}
			/>
			
			<Button
				onClick={handleSave}
				disabled={isPending}
			>
				{translate('save')}
			</Button>
		</Paper>
	);
};

