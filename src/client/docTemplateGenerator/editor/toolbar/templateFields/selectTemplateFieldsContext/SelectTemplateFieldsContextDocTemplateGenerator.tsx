import React from 'react';
import {MapperTemplateFieldsDocTemplateGenerator} from "@client/docTemplateGenerator/types/templates";

import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select, {SelectChangeEvent} from '@mui/material/Select';


export const SelectTemplateFieldsContextDocTemplateGenerator = ({
                                                             mapperTemplateFields,
                                                             onChange,
                                                             context
                                                         }: {
    mapperTemplateFields: MapperTemplateFieldsDocTemplateGenerator[]
    context: string
    onChange: (context: string) => void
}) => {

    const handleChange = (event: SelectChangeEvent) => {
        onChange(event.target.value as string);
    };

    const list = mapperTemplateFields.map((field) => {
        return (
            <MenuItem
                key={field.context}
                value={field.context}
            >
                {field.label}
            </MenuItem>
        )
    })

    return (
        <FormControl
            fullWidth
        >
            <InputLabel>Тип даних</InputLabel>
            <Select
                value={context}
                label="Тип даних"
                onChange={handleChange}
            >
                {list}
            </Select>
        </FormControl>
    );
};
