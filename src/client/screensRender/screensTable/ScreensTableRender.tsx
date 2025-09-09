import React, {useCallback, useEffect, useMemo} from 'react'
import {Tabs} from '@client/ui/tabs/Tabs'
import sx from './sx'
import {ToggleShowSidebarBtn} from "@client/toggleShowSidebar/ToggleShowSidebarBtn";
import {ScreensTableRenderView} from "@screens/render/interfaces/screenTableRender";
import {useScreens} from "@client/publicHooks/useScreens";
import {useTranslate} from '@client/publicHooks/useTranslate';
import {ScreenRenderProvider} from "@client/context/providers/ScreenRenderProvider";
import {IScreen} from "@screens/interfaces/screen";
import {useTargetScreenKey} from "@client/publicHooks/useTargetScreenKey";
import {useSetTargetScreenKey} from "@client/publicHooks/useSetTargetScreenKey";
import {useSetCustomColumns} from "@client/publicHooks/useSetCustomColumns";


const OnSetCustomColumns = () => {
	const setCustomColumns = useSetCustomColumns()
	
	useEffect(() => {
		setCustomColumns().then(() => {})
	}, []);
	return null
}


const ScreenRender = ({screen}: {
	screen: IScreen<any, any, any, any>,
}) => {
	return (
		<>
			<screen.ScreenOnMount/>
			
			<ScreenRenderProvider
				render={screen.render}
			>
				<screen.render.ContainerRender
					sidebar={<screen.render.SidebarRender/>}
					workSpace={<screen.render.WorkspaceRender/>}
				/>
			</ScreenRenderProvider>
		</>
	)
}

export const ScreensTableRender: ScreensTableRenderView<any, any, any, any> = () => {
	
	
	const screens = useScreens()
	const targetScreenKey = useTargetScreenKey()
	const setTargetScreenKey = useSetTargetScreenKey()
	const translate = useTranslate()
	
	const handleChangeTabIndex = useCallback((value: number) => {
		const screen = screens.find((_, i) => i === value)
		if (!screen) {
			return
		}
		setTargetScreenKey(screen.key)
	}, [screens, setTargetScreenKey])
	
	
	const tabs = screens.map((screen) => {
		return (
			{
				label: translate(screen.name),
				component: <ScreenRender
					screen={screen}
				/>,
			}
		)
	})
	
	const value: number = useMemo(() => {
		const index = screens.findIndex((screen) => screen.key === targetScreenKey)
		if (index < 0) {
			return 0
		}
		return index
	}, [screens, targetScreenKey, translate])
	
	return (
		<>
			<OnSetCustomColumns/>
			
			<Tabs
				tabs={tabs}
				sx={sx.root}
				value={value}
				setValue={handleChangeTabIndex}
				headerChildren={<ToggleShowSidebarBtn/>}
			/>
		</>
	)
}
