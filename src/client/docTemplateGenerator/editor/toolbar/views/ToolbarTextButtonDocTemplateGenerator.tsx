import React, {ReactElement, ReactNode} from 'react';
import {Button} from "@mui/material";

const sx = {
    root:{
        fontSize:'10px',
    }
}


export const ToolbarTextButtonDocTemplateGenerator = ({
                                                     onClick,
                                                     disabled,
                                                     children,
                                                     startIcon,
                                                     endIcon,
                                                 }: {
    disabled?: boolean
    onClick: () => void
    children: ReactNode
    startIcon?: ReactElement
    endIcon?: ReactElement
}) => {
    return (
        <Button
            onClick={onClick}
            disabled={disabled}
            startIcon={startIcon}
            endIcon={endIcon}
            size={'small'}
            sx={sx.root}
        >
            {children}
        </Button>
    );
};
