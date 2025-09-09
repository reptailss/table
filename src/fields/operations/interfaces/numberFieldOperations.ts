import {ISumNumberOperation} from "@operations/interfaces/sumNumberOperation";
import {IMinNumberOperation} from "@operations/interfaces/minNumberOperation";
import {IMaxNumberOperation} from "@operations/interfaces/maxNumberOperation";
import {IAverageNumberOperation} from "@operations/interfaces/averageNumberOperation";

export interface INumberFieldOperations {
	sumOperation: ISumNumberOperation
	
	minOperation: IMinNumberOperation
	
	maxOperation: IMaxNumberOperation
	
	averageOperation: IAverageNumberOperation
	
}