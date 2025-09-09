import React, {ReactNode, useCallback} from 'react'
import TabsMui from '@mui/material/Tabs'
import Tab from '@mui/material/Tab'
import Box from '@mui/material/Box'
import {TabPanel} from '@client/ui/tabs/tabPanel/TabPanel'
import baseSx from './sx'
import {TabItem} from '@client/ui/tabs/types'
import {SxStyle} from "@sx";


export const Tabs = ({
						 tabs,
						 sx = {},
						 onClickTab,
						 headerChildren,
						 value,
						 setValue,
					 }: {
	tabs: TabItem[]
	value: number
	setValue: (value: number) => void
	onClickTab?: (tab: { label: string | ReactNode, index: number, key?: string }) => void,
	sx?: SxStyle,
	headerChildren?: ReactNode
}) => {
	
	
	const handleChange = useCallback((_: unknown, newValue: number) => {
		setValue(newValue)
	}, [])
	
	return (
		<Box
			sx={sx}
		>
			<Box
				sx={{borderBottom: 1, borderColor: 'divider', position: 'relative'}}
			>
				{headerChildren && headerChildren}
				
				<TabsMui
					sx={baseSx.wrap}
					className={'customTabsHeaderInner'}
					value={value}
					onChange={handleChange}
				>
					{tabs.map((item, i) => {
						const {label} = item
						const onClick = () => {
							if (onClickTab) {
								onClickTab({
									label, index: i,
									key: item.key,
								})
							}
						}
						return (
							<Tab
								key={i}
								onClick={onClickTab && onClick}
								sx={baseSx.tabHeader}
								className={'customTabHeader'}
								label={label}
							/>
						)
					})}
				</TabsMui>
			</Box>
			
			<Box
				sx={baseSx.inner}
				className={'customTabsInner'}
			>
				{tabs.map((tab, i) => {
					return (
						<TabPanel
							key={i}
							value={value}
							index={i}
							children={tab.component}
						/>
					
					)
				})}
			</Box>
		</Box>
	)
}
