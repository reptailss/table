import React from "react";
import {Typography} from "@mui/material";
import {IBooleanRender} from "@fields/render/interfaces/boolean";
import {FieldRenderView, FieldValueRenderView} from "@fields/render/interfaces/render";
import {Input} from "@client/ui/inputs/Input";
import {AbstractFieldRender} from "@fields/render/abstract/AbstractFieldRender";
import {BooleanRenderValueRenderConfig} from "@fields/render/valueRenderConfig/BooleanRenderValueRenderConfig";

const FieldRender: FieldRenderView<boolean> = (props) => {
	return (
		<Input
			size={'small'}
			defaultValue={props.initialValue || ''}
			label={props.field.name || undefined}
			onChange={(e) => props.onChange(true)}
		/>
	)
}

const ValueRender: FieldValueRenderView<boolean> = (props) => {
	const value = props.field.render.getStringValue(props.value,props.translate)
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

export class BooleanFieldRender extends AbstractFieldRender<boolean> implements IBooleanRender {
	
	public valueRenderConfig = new BooleanRenderValueRenderConfig()
	
	public FieldRender = FieldRender
	
	public ValueRender = ValueRender
	
	public getStringValue(value: boolean, translate: (key: string) => string): string {
		if (this.valueRenderConfig.transformValueCb) {
			return this.valueRenderConfig.transformValueCb(value, translate)
		}
		if (this.valueRenderConfig.hasToText) {
			return value ? translate('yes') : translate('no')
		}
		return String(value)
	}
}