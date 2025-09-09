import {useContext} from 'react'
import {ShowSidebarContextValue} from '@client/context'

export function useShowSidebar():boolean {
	return useContext(ShowSidebarContextValue)
}