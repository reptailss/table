import React from "react";
import {Input} from "@client/ui/inputs/Input";
import {INumberRender} from "@fields/render/interfaces/number";
import {NumberRenderValueRenderConfig} from "@fields/render/valueRenderConfig/NumberRenderValueRenderConfig";
import {FieldRenderView, FieldValueRenderView} from "@fields/render/interfaces/render";
import {Typography} from "@mui/material";
import {AbstractFieldRender} from "@fields/render/abstract/AbstractFieldRender";

const FieldRender: FieldRenderView<number> = (props) => {
	return (
		<Input
			size={'small'}
			defaultValue={props.initialValue || ''}
			label={props.field.name || undefined}
			onChange={(e) => props.onChange(Number(e.target.value))}
		/>
	)
}

const ValueRender: FieldValueRenderView<number> = (props) => {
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
					},
					display:'inline'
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
				display:'inline'
			}}
		>
			{value}
		</Typography>
	)
}

export class NumberFieldRender extends AbstractFieldRender<number> implements INumberRender {
	
	public valueRenderConfig = new NumberRenderValueRenderConfig()
	
	public FieldRender = FieldRender
	
	public ValueRender = ValueRender
	
	public getStringValue(value: number, translate: (key: string) => string): string {
		if (this.valueRenderConfig.transformValueCb) {
			return this.valueRenderConfig.transformValueCb(value, translate)
		}
		return String(value)
	}
	
}