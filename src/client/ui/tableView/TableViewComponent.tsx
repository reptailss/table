import React, {ReactNode, RefObject} from 'react';
import {Table} from "@mui/material";


export const TableViewComponent = ({
                                children,
                            }: {
    children: ReactNode
}) => {
    return (
        <Table
            stickyHeader
            size={'small'}
        >
            {children}
        </Table>
    );
};
