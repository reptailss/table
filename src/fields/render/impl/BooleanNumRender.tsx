import React from "react";
import {Typography} from "@mui/material";
import {IBooleanNumRender} from "@fields/render/interfaces/booleanNum";
import {FieldRenderView, FieldValueRenderView} from "@fields/render/interfaces/render";
import {Input} from "@client/ui/inputs/Input";
import {AbstractFieldRender} from "@fields/render/abstract/AbstractFieldRender";
import {BooleanNumRenderValueRenderConfig} from "@fields/render/valueRenderConfig/BooleanNumRenderValueRenderConfig";

const FieldRender: FieldRenderView<0 | 1> = (props) => {
	return (
		<Input
			size={'small'}
			defaultValue={props.initialValue || ''}
			label={props.field.name || undefined}
			onChange={(e) => props.onChange(e.target.value ? 1 : 0)}
		/>
	)
}

const ValueRender: FieldValueRenderView<0 | 1> = (props) => {
	const value = props.field.render.getStringValue(props.value,props.translate)
	
	if(props.field.name){
		return (
			<Typography
				sx={{
					fontSize: props.renderConfig?.fontSize || undefined,
					margin: props.renderConfig?.margin || undefined,
					padding: props.renderConfig?.padding || undefined,
					color: props.renderConfig?.color || undefined,
					'& .span-table-preview':{
						fontWeight:'bold'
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

export class BooleanNumRender extends AbstractFieldRender<0 | 1> implements IBooleanNumRender {
	
	public valueRenderConfig = new BooleanNumRenderValueRenderConfig()
	
	public FieldRender = FieldRender
	
	public ValueRender = ValueRender
	
	public getStringValue(value: 0 | 1, translate: (key: string) => string): string {
		if (this.valueRenderConfig.transformValueCb) {
			return this.valueRenderConfig.transformValueCb(value, translate)
		}
		if (this.valueRenderConfig.hasToText) {
			return value ? translate('yes') : translate('no')
		}
		return String(value)
	}
}