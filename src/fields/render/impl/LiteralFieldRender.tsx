import React from "react";
import {Input} from "@client/ui/inputs/Input";
import {Typography} from "@mui/material";
import {ILiteralRender} from "@fields/render/interfaces/literal";
import {LiteralRenderValueRenderConfig} from "@fields/render/valueRenderConfig/LiteralRenderValueRenderConfig";
import {FieldRenderView, FieldValueRenderView} from "@fields/render/interfaces/render";
import {AbstractFieldRender} from "@fields/render/abstract/AbstractFieldRender";
import {Value} from "sass";


const FieldRender: FieldRenderView<string> = (props) => {
	return (
		<Input
			size={'small'}
			defaultValue={props.initialValue || ''}
			label={props.field.name || undefined}
			onChange={(e) => props.onChange(e.target.value)}
		/>
	)
}

const ValueRender: FieldValueRenderView<string> = (props) => {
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


export class LiteralFieldRender<Value extends string> extends AbstractFieldRender<Value> implements ILiteralRender<Value> {
	
	public valueRenderConfig = new LiteralRenderValueRenderConfig()
	
	public FieldRender = FieldRender as any
	
	public ValueRender = ValueRender
	
	public getStringValue(value: Value[number], translate: (key: string) => string): string {
		return  String(value)
	}
}