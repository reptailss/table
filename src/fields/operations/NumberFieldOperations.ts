import {ISumNumberOperation} from "@operations/interfaces/sumNumberOperation";
import {IMinNumberOperation} from "@operations/interfaces/minNumberOperation";
import {IMaxNumberOperation} from "@operations/interfaces/maxNumberOperation";
import {IAverageNumberOperation} from "@operations/interfaces/averageNumberOperation";
import {INumberFieldOperations} from "@fields/operations/interfaces/numberFieldOperations";
import {SumNumberOperation} from "@operations/SumNumberOperation";
import {MinNumberOperation} from "@operations/MinNumberOperation";
import {MaxNumberOperation} from "@operations/MaxNumberOperation";
import {AverageNumberOperation} from "@operations/AverageNumberOperation";

export class NumberFieldOperations implements INumberFieldOperations {
	public sumOperation: ISumNumberOperation = new SumNumberOperation()
	public minOperation: IMinNumberOperation = new MinNumberOperation()
	public maxOperation: IMaxNumberOperation = new MaxNumberOperation()
	public averageOperation: IAverageNumberOperation = new AverageNumberOperation()
}