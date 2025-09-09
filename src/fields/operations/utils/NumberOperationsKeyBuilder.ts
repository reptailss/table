export class NumberOperationsKeyBuilder {
	
	static sum(key: string) {
		return `${key}_sum`
	}
	
	static min(key: string) {
		return `${key}_min`
	}
	
	static max(key: string) {
		return `${key}_max`
	}
	
	static average(key: string) {
		return `${key}_average`
	}
}