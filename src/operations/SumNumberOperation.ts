import {ISumNumberOperation} from "@operations/interfaces/sumNumberOperation";
import {FinallyOperationCb, NumberOperationCb} from "@operations/interfaces/operation";
import {AbstractNumberOperation} from "@operations/abstract/AbstractNumberOperation";


const calcSum: NumberOperationCb = (value, acc) => {
	if (!value) {
		return acc
	}
	return acc + value
}

const finalValue: FinallyOperationCb = (acc, numbersCount) => acc

export class SumNumberOperation extends AbstractNumberOperation implements ISumNumberOperation {
	public initialValue: number = 0
	public type = 'sum' as const
	
	public finallyCb = finalValue
	public operationCb = calcSum
	
}