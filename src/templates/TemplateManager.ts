import {ITemplateManager} from "./interfaces/templatesManager";
import {RowTemplateManager} from "@templates/RowTemplateManager";
import {RowsTemplateManager} from "@templates/RowsTemplateManager";

export class TemplateManager<Row, TableContext, AppContext> implements ITemplateManager<Row, TableContext, AppContext> {
	
	public rowManager = new RowTemplateManager<Row, TableContext,AppContext>()
	public rowsManager = new RowsTemplateManager<Row, TableContext,AppContext>()
	
}