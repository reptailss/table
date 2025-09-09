import {useContext} from 'react'
import {TargetScreenKeyContextValueSetterValue} from '@client/context'

export function useSetTargetScreenKey(): (screenKey: string) => void {
	return useContext(TargetScreenKeyContextValueSetterValue)
}