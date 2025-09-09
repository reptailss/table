import React, {ReactNode, useCallback, useEffect} from 'react'
import {TargetScreenKeyContextValue, TargetScreenKeyContextValueSetterValue} from '@client/context'
import {IScreensManager} from "@screens/interfaces/screenManager";

export const TargetScreenKeyProvider = ({
											children,
											initial,
											screensManager,
										}: {
	children: ReactNode
	initial: string
	screensManager: IScreensManager<any, any, any, any>
}) => {
	
	const [targetKey, setTargetKey] = React.useState<string>(initial)
	
	useEffect(() => {
		const original = screensManager.setTargetScreenKey.bind(screensManager);
		screensManager.setTargetScreenKey = (...args) => {
			const result = original.apply(this, args);
			setTargetKey(args[0])
			return result;
		}
		
		return () => {
			screensManager.setTargetScreenKey = original;
		}
	}, []);
	
	const onSetTargetKey = useCallback((key: string) => {
		setTargetKey(key)
		screensManager.targetScreenKey = key
	}, [screensManager])
	
	return (
		<TargetScreenKeyContextValueSetterValue.Provider
			value={onSetTargetKey}
		>
			<TargetScreenKeyContextValue.Provider
				value={targetKey}
			>
				{children}
			</TargetScreenKeyContextValue.Provider>
		</TargetScreenKeyContextValueSetterValue.Provider>
	)
}

