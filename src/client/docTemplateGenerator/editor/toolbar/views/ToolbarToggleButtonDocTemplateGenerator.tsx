import {ToggleButtonProps} from '@mui/material/ToggleButton';
import React from 'react';
import {ToggleButton} from "@mui/material";


export const ToolbarToggleButtonDocTemplateGenerator = (props: ToggleButtonProps) => {
    return (
        <ToggleButton
            {...props}
            sx={{
                ...props.sx,
                boxShadow: "none",
                borderWidth: 1,
                borderStyle: "solid",
                width:'40px',
                height:'40px'
            }}
        />
    );
};
