import React, {useCallback, useMemo} from 'react';
import {SelectTargetGroupColumnRenderView} from "@screens/render/interfaces/selectTargetGroupColumnRender";
import {MultiSelect} from "@client/ui/select/MultiSelect";
import {IGroupColumn} from "@columns/interfaces/groupColumn";
import {useTargetGroupColumns} from "@client/publicHooks/useTargetGroupColumns";
import {useGroupColumns} from "@client/publicHooks/useGroupColumns";
import {useSetTargetGroupColumns} from '@client/publicHooks/useSetTargetGroupColumns';
import {useTranslate} from "@client/publicHooks/useTranslate";
import {useGroupCustomColumns} from "@client/publicHooks/useGroupCustomColumns";

export const SelectTargetGroupColumnsScreenRender: SelectTargetGroupColumnRenderView = () => {
	
	const groupColumns = useGroupColumns()
	const targetGroupColumns = useTargetGroupColumns()
	const setTargetGroupColumns = useSetTargetGroupColumns()
	const groupCustomColumns = useGroupCustomColumns()
	const translate = useTranslate()
	const targetValue = useMemo(() => {
		if (!targetGroupColumns.length) {
			return []
		}
		return targetGroupColumns.map((value, index) => {
			return value.key
		})
		
	}, [targetGroupColumns])
	
	const options = useMemo(() => {
		return [
			...groupColumns.map((value, index) => {
				return {
					value: value.key,
					label: value.name ? translate(value.name) : value.key,
				}
			}),
			...groupCustomColumns.map((value, index) => {
				return {
					value: value.key,
					label: value.name ? value.name : value.key,
				}
			}),
		]
	}, [groupColumns,groupCustomColumns])
	
	
	const handleChange = useCallback((value: string[]) => {
		const groups = value.map((value) => {
			const res = groupColumns.find((group, index) => {
				const groupValue = group.key
				return value == groupValue
			})
			if (res) {
				return res
			}
			
			return groupCustomColumns.find((group, index) => {
				const groupValue = group.key
				return value == groupValue
			})
		}).filter((group) => !!group)
		setTargetGroupColumns(groups as IGroupColumn<any>[])
	}, [groupColumns, groupCustomColumns])
	return (
		<MultiSelect
			label={translate('groupBy')}
			options={options}
			value={targetValue}
			onChange={handleChange}
		/>
	);
};

