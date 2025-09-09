import {SxProps} from '@mui/material';
import React, {ReactNode} from 'react';
import TableCell from "@mui/material/TableCell";



export const CellViewComponent = ({
                               children,
                               component = 'th',
                               align = 'left',
                               sx,
                               size = 'small',
                               rowSpan,
                               colSpan,
                               className,
                           }: {
    align?: 'center' | 'inherit' | 'justify' | 'left' | 'right',
    component?: any,
    sx?: SxProps,
    size?: 'small' | 'medium',
    children: ReactNode,
    rowSpan?: number,
    colSpan?: number | '100%',
    className?: string
    
}) => {
    return (
        <TableCell
            scope="row"
            size={size}
            rowSpan={rowSpan as number}
            component={component}
            colSpan={colSpan as number}
            align={align}
            className={className}
            sx={sx}
        >
            {children}
        </TableCell>
    );
};
