import React from "react";
import {IEnumRender} from "@fields/render/interfaces/enum";
import {EnumRenderValueRenderConfig} from "@fields/render/valueRenderConfig/EnumRenderValueRenderConfig";
import {Typography} from "@mui/material";
import {FieldRenderView, FieldValueRenderView} from "@fields/render/interfaces/render";
import {Input} from "@client/ui/inputs/Input";
import {AbstractFieldRender} from "@fields/render/abstract/AbstractFieldRender";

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

export class EnumFieldRender<Value extends readonly string[]> extends AbstractFieldRender<Value[number]> implements IEnumRender<Value> {
	
	public valueRenderConfig = new EnumRenderValueRenderConfig()
	
	public FieldRender = FieldRender
	
	public ValueRender = ValueRender
	
	public getStringValue(value: Value[number], translate: (key: string) => string): string {
		return String(value)
	}
}