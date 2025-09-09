import {FinallyOperationCb, NumberOperationCb} from "@operations/interfaces/operation";
import {AbstractNumberOperation} from "@operations/abstract/AbstractNumberOperation";
import {IMaxNumberOperation} from "@operations/interfaces/maxNumberOperation";
import {IAverageNumberOperation} from "@operations/interfaces/averageNumberOperation";


const calcMax: NumberOperationCb = (value, acc) => {
	if (!value) {
		return acc
	}
	if (value > acc) {
		return value
	}
	return acc
}

const finalValue: FinallyOperationCb = (acc, numbersCount) => {
	if (!numbersCount) {
		return 0
	}
	return Number((acc / numbersCount).toFixed(2))
}

export class AverageNumberOperation extends AbstractNumberOperation implements IAverageNumberOperation {
	public initialValue: number = 0
	public type = 'average' as const
	
	public finallyCb = finalValue
	
	
	public operationCb = calcMax
	
}