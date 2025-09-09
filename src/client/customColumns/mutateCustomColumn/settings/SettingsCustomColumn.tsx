import React from 'react';
import {CustomColumnSettings} from "@customColumns/types/settings";
import Stack from '@mui/material/Stack';
import {FormControlLabel, Switch} from "@mui/material";
import {useTranslate} from "@client/publicHooks/useTranslate";

export const SettingsCustomColumn = ({
										 settings,
										 onChangeSettings,
									 }: {
	settings: CustomColumnSettings
	onChangeSettings: (settings: CustomColumnSettings) => void
}) => {
	const translate = useTranslate()
	
	return (
		<Stack
			gap={1}
		>
			<FormControlLabel
				control={<Switch
					checked={settings.show_in_template === 1}
					onChange={(e) => {
						onChangeSettings({
							...settings,
							show_in_template: e.target.checked ? 1 : 0
						})
					}}
				/>} label={translate('showInTemplate')}
			/>
			
			<FormControlLabel
				control={<Switch
					checked={settings.show_in_group === 1}
					onChange={(e) => {
						onChangeSettings({
							...settings,
							show_in_group: e.target.checked ? 1 : 0
						})
					}}
				/>} label={translate('showInGroup')}
			/>
		</Stack>
	);
};

