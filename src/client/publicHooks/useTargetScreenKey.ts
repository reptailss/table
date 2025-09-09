import {useContext} from 'react'
import {TargetScreenKeyContextValue} from '@client/context'

export function useTargetScreenKey(): string {
	return useContext(TargetScreenKeyContextValue)
}