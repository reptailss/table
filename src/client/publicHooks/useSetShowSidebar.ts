import {useContext} from 'react'
import {ShowSidebarContextSetter} from '@client/context'

export function useSetShowSidebar():(showSidebar:boolean)=>void {
	return useContext(ShowSidebarContextSetter)
}