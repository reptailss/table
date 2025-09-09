export type ContextRootData = Record<string, string>

export type ContextMapperData = Record<string, Record<string, string>[]>
export type ContextGroupMapperData = Record<string, {
	group: Record<string, string>,
	values: Record<string, string>[]
}[]>