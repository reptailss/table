import React from "react";
import {IDateRender} from "@fields/render/interfaces/date";
import {DateRenderValueRenderConfig} from "@fields/render/valueRenderConfig/DateRenderValueRenderConfig";
import {Typography} from "@mui/material";
import {FieldRenderView, FieldValueRenderView} from "@fields/render/interfaces/render";
import {Input} from "@client/ui/inputs/Input";
import {AbstractFieldRender} from "@fields/render/abstract/AbstractFieldRender";


function formatDate(date: Date, format: 'DD.MM.YYYY' | 'DD.MM.YYYY HH:mm'): string {
	const DD = String(date.getDate()).padStart(2, '0')
	const MM = String(date.getMonth() + 1).padStart(2, '0')
	const YYYY = date.getFullYear()
	const HH = String(date.getHours()).padStart(2, '0')
	const mm = String(date.getMinutes()).padStart(2, '0')
	
	switch (format) {
		case 'DD.MM.YYYY':
			return `${DD}.${MM}.${YYYY}`
		case 'DD.MM.YYYY HH:mm':
			return `${DD}.${MM}.${YYYY} ${HH}:${mm}`
		default:
			return date.toLocaleDateString()
	}
}

const FieldRender: FieldRenderView<Date> = (props) => {
	return (
		<Input
			size={'small'}
			defaultValue={props.initialValue || ''}
			label={props.field.name || undefined}
			onChange={(e) => props.onChange(new Date())}
		/>
	)
}

const ValueRender: FieldValueRenderView<Date> = (props) => {
	const value = props.field.render.getStringValue(props.value, props.translate)
	if (props.field.name) {
		return (
			<Typography
				sx={{
					fontSize: props.renderConfig?.fontSize || undefined,
					margin: props.renderConfig?.margin || undefined,
					padding: props.renderConfig?.padding || undefined,
					color: props.renderConfig?.color || undefined,
					'& .span-table-preview': {
						fontWeight: 'bold'
					}
				}}
			>
				<span className={'span-table-preview'}>{props.translate(props.field.name)}</span> : {value}
			</Typography>
		)
	}
	
	return (
		<Typography
			sx={{
				fontSize: props.renderConfig?.fontSize || undefined,
				margin: props.renderConfig?.margin || undefined,
				padding: props.renderConfig?.padding || undefined,
				color: props.renderConfig?.color || undefined,
			}}
		>
			{value}
		</Typography>
	)
}

export class DateFieldRender extends AbstractFieldRender<Date> implements IDateRender {
	
	public valueRenderConfig = new DateRenderValueRenderConfig()
	
	public FieldRender = FieldRender
	
	public ValueRender = ValueRender
	
	public getStringValue(value: Date, translate: (key: string) => string) {
		if (this.valueRenderConfig.transformValueCb) {
			return this.valueRenderConfig.transformValueCb(value, translate)
		}
		if (this.valueRenderConfig.format) {
			return formatDate(new Date(value), this.valueRenderConfig.format)
		}
		return new Date(value).toLocaleDateString()
	}
}