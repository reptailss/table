import React from "react";
import {Input} from "@client/ui/inputs/Input";
import {Typography} from "@mui/material";
import {StringRenderValueRenderConfig} from "@fields/render/valueRenderConfig/StringRenderValueRenderConfig";
import {IStringRender} from "@fields/render/interfaces/string";
import {FieldRenderView, FieldValueRenderView} from "@fields/render/interfaces/render";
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

export class StringFieldRender extends AbstractFieldRender<string> implements IStringRender {
	
	public valueRenderConfig = new StringRenderValueRenderConfig<string>()
	
	public FieldRender = FieldRender
	
	public ValueRender = ValueRender
	
	public getStringValue(value: string, translate: (key: string) => string): string {
		if (this.valueRenderConfig.transformValueCb) {
			return this.valueRenderConfig.transformValueCb(value, translate)
		}
		return value
	}
	
}