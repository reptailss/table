import React, {ReactNode} from 'react'
import {Box} from '@mui/material'
import Paper from '@mui/material/Paper'
import {useMedia} from '@client/hooks/ui/useMediaView'
import {SxStyle} from "@sx";
import sx from './sx'
import {useShowSidebar} from "@client/publicHooks/useShowSidebar";

export const ContainerScreenRenderViewComponent = ({
													   workSpace,
													   sidebar,
													   sxContainerDesktop,
												   }: {
	workSpace: ReactNode
	sidebar: ReactNode
	sxContainerDesktop?: SxStyle
}) => {
	const {isDesktop} = useMedia()
	
	const showSidebar = useShowSidebar()
	
	if (!isDesktop) {
		return (
			<Box
				sx={sx.rootMobile}
			>
				{sidebar && <Box
                    sx={sx.mobilePaper}
                >
					{sidebar}
                </Box>}
				<Box
					sx={sx.content}
				>
					{workSpace}
				</Box>
			</Box>
		)
	}
	
	return (
		<Box
			sx={sxContainerDesktop ? {...sx.container, ...sxContainerDesktop} as SxStyle : sx.container}
			className={'rootTableContainer'}
		>
			<Box
				sx={sx.content}
				className={'rootTableContent'}
			>
				
				{workSpace}
			</Box>
			
			{sidebar && showSidebar && (
				<Paper
					sx={sx.sidebar}
					className={'rootTableSidebar'}
				>
					<Box
						sx={sx.inner}
					>
						{sidebar}
					</Box>
				</Paper>
			)}
		</Box>
	)
}

