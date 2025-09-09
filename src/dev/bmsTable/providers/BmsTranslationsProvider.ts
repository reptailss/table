import {ITranslationsProvider} from "../../../translations/interfaces";

const TRANSLATES: Record<string, string> = {
	list: 'Список',
	export: 'Експорт',
	search: 'Пошук',
	action: 'Дія',
	groupBy: 'Групувати',
	sum: 'Сума',
	minValues: 'Мінімальні значення',
	maxValues: 'Максимальні значення',
	averageValues: 'Середні значення',
	info: 'Інф.',
	min: 'Мін.',
	max: 'Макс.',
	selectAllGroups: 'Вибрати всі групи',
	deselectAllGroups: 'Очистити всі групи',
	selectAllRows: 'Вибрати всі рядки',
	deselectAllRows: 'Очистити всі рядки',
	templates: 'Шаблони',
	notFoundProviders: 'Не знайдено провайдерів',
	notFound: 'Нічого не знайдено',
	template: 'Шаблон',
	oneRow: 'Один рядок',
	allRows: 'Всі рядки',
	add: 'Додати',
	addTable: 'Додати таблицю',
	deleteTable: 'Видалити таблицю',
	addColumn: 'Додати колонку',
	deleteColumn: 'Видалити колонку',
	columnsCount: 'Кількість колонок',
	rowsCount: 'Кількість рядків',
	addRow: 'Додати рядок',
	deleteRow: 'Видалити рядок',
	addList: 'Додати список',
	save: 'Зберегти',
	cancel: 'Скасувати',
	addTemplateDynamicValueOnPressHelpMessage: 'Щоб додати динамічне значення затисніть клавішу "@"',
	addGrid: 'Додати сітку',
	deleteGrid: 'Видалити сітку',
	dynamicDocName: 'Динамічна назва документу',
	templateName: 'Назва шаблону',
	templateDescription: 'Опис шаблону',
	orientation: 'Орієнтація',
	portraitOrientation: 'Портретна орієнтація',
	landscapeOrientation: 'Альбомна орієнтація',
	group: 'Група',
	groups: 'Групи',
	import: 'Імпорт',
	type: 'Тип',
	next: 'Далі',
	addTemplate: 'Додати шаблон',
	addExport: 'Додати експорт',
	rows: 'Рядки',
	groupRows: 'Погруповані рядки',
	name: 'Назва',
	yes: 'Так',
	no: 'Ні',
	customColumns: 'Кастомні колонки',
	static:'Статичний',
	calc:'Калькуляція',
	join:'Зєднання',
	transformNumberToWord:'Трансформація числа в слово',
	defaultValue:'Дефолтне значення',
	number:'Число',
	string:'Стрічка',
	valueType:'Тип значення',
	column:'Колонка',
	plus:'Додати',
	minus:'Відняти',
	divide:'Помножити',
	multiply:'Поділити',
	showInTemplate:'Відображати в шаблонах',
	showInGroup:'Відображати в групуванні',
	operationSettings:'Налаштування операцій',
	sumValue:'Сумарне значення',
	minValue:'Мінімальне значення',
	maxValue:'Максимальне значення',
	averageValue:'Середнє значення',
	defaultExport:'Дефолтний експорт',
	value:'Значення',
	delete:'Видалити',
	docs:'Документи',
	docsList:'Список документів',
	generateDoc:'Генерувати документ',
	generateDocs:'Генерувати документи',
	all:'Всі',
	multipleRow:'Кілька рядків',
	onThePage:'На сторінці',
}

export class BmsTableTranslationsProvider implements ITranslationsProvider<any,any,any,any> {
	private translates:Record<string, string> = {}
	
	public translate(key: string): string {
		if (!(key in this.translates)) {
			return key
		}
		return this.translates[key]
	}
	
	public async init(): Promise<void> {
		return  new Promise((resolve,reject)=>{
			setTimeout(()=>{
				this.translates = TRANSLATES
				resolve()
			},1000)
		})
	}
}
