import React from 'react';
import {FormControlLabel, Switch} from "@mui/material";
import {Divider} from "@client/ui/divider/Divider";
import {useTranslate} from "@client/publicHooks/useTranslate";
import {TableOperationColumnSettings} from "@customColumns/types/settings";

export const OperationSettingsCustomColumn = ({
												  operationSettings,
												  onChangeOperationSettings,
											  }: {
	operationSettings: TableOperationColumnSettings
	onChangeOperationSettings: (operationSettings: TableOperationColumnSettings) => void
}) => {
	
	const translate = useTranslate()
	
	return (
		<>
			<Divider
				label={translate('operationSettings')}
				sx={{
					margin:'15px 0'
				}}
			/>
			
			<FormControlLabel
				control={<Switch
					checked={operationSettings?.is_sum_enabled === 1}
					onChange={(e) => {
						onChangeOperationSettings({
							...operationSettings,
							is_sum_enabled: e.target.checked ? 1 : 0
						})
					}}
				/>} label={translate('sumValue')}
			/>
			
			<FormControlLabel
				control={<Switch
					checked={operationSettings?.is_min_enabled === 1}
					onChange={(e) => {
						onChangeOperationSettings({
							...operationSettings,
							is_min_enabled: e.target.checked ? 1 : 0
						})
					}}
				/>} label={translate('minValue')}
			/>
			
			<FormControlLabel
				control={<Switch
					checked={operationSettings?.is_max_enabled === 1}
					onChange={(e) => {
						onChangeOperationSettings({
							...operationSettings,
							is_max_enabled: e.target.checked ? 1 : 0
						})
					}}
				/>} label={translate('maxValue')}
			/>
			
			<FormControlLabel
				control={<Switch
					checked={operationSettings?.is_average_enabled === 1}
					onChange={(e) => {
						onChangeOperationSettings({
							...operationSettings,
							is_average_enabled: e.target.checked ? 1 : 0
						})
					}}
				/>} label={translate('averageValue')}
			/>
			
			<Divider
				sx={{
					margin:'15px 0'
				}}
			/>
		</>
	);
};

