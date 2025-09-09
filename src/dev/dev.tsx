import {ObjectField} from '../fields/impl/ObjectField'
import {NumberField} from '../fields/impl/NumberField'
import {StringField} from '../fields/impl/StringField'
import ReactDOM from 'react-dom/client'
import React, {useMemo, useState} from 'react'
import {IField} from "../fields/interfaces/field";
import {RowsManager} from "../row/RowsManager";
import {RowColumn} from "../columns/RowColumn";
import {HeadColumn} from "../columns/HeadColumn";
import {GroupColumn} from "../columns/GroupColumn";
import {SearchField} from "../searcher/SearchField";
import {RowActionColumn} from "../columns/RowActionColumn";
import {AbstractActionRowButton} from "../columns/abstract/AbstractActionRowButton";
import {IActionRowButton} from "../columns/interfaces/rowActionColumn";
import {ArrayField} from "../fields/impl/ArrayField";
import {BmsTable} from "./bmsTable/BmsTable";
import {BmsTableAppContext} from "./bmsTable/types/appContext";
import {BmsTableView} from "./bmsTable/BmsTableView";
import {BooleanField} from "../fields/impl/BooleanField";
import {SortableValue} from "../sortable/SortableValue";
import {DateField} from "../fields/impl/DateField";
import {useTranslate} from "../client/publicHooks/useTranslate";
import {CellViewComponent} from '@client/ui/tableView/CellViewComponent'


type BmsTableContext = {
	test: string
}

type BmsActionsContext = {
	editUser: (user: User) => void
}
type User = {
	id: number
	name: string
	age: number
	type: string
	status: string
	info: {
		test: string
	}
}


const userField: IField<User> = new ObjectField({
	id: new NumberField().setIsId(),
	name: new StringField(),
	age: new NumberField(),
	type: new StringField(),
	status: new StringField(),
	info: new ObjectField({
		test: new StringField().setIsId(),
	})
})


const table = new BmsTable<User, BmsTableContext, BmsActionsContext>(
	new RowsManager(userField),
)

type UserMapper = {
	name: string
	age: number
}

table.templateManager.rowManager.saveMapperTemplateFieldByValue<UserMapper>({
	value: [
		{
			age: 10,
			name: 'Дегі'
		},
		{
			age: 10,
			name: 'Норм'
		}
	],
	label: 'Користувач(dynamic)',
	context: 'dynamicUsers',
	fields: [
		{
			key: 'name',
			label: 'імя юзера',
			getValueCb(props: {
				mapperRow: UserMapper
				row: User
			}): string {
				return `${props.mapperRow.name} status - :${props.row.status}`
			}
		},
		{
			key: 'age',
			label: 'Вік юзера',
			getValueCb(props: {
				mapperRow: UserMapper
				row: User
			}): string {
				return `${props.mapperRow.age} status - :${props.row.status}`
			}
		}
	]
})

table.templateManager.rowManager.saveMapperTemplateFieldByCb<UserMapper>({
	getValueCb(props: {
		row: User;
		tableContext: BmsTableContext;
		appContext: BmsTableAppContext
	}): Promise<UserMapper[]> {
		return new Promise((resolve) => {
			setTimeout(() => {
				resolve([
					{
						name: `дiгі - ${props.appContext.legalEntityId}`,
						age: 10
					},
					{
						name: 'timon',
						age: 10
					},
				])
			}, 300)
		})
	},
	label: 'Користувач',
	context: 'users',
	fields: [
		{
			key: 'name',
			label: 'імя юзера',
			getValueCb(props: {
				mapperRow: UserMapper
				row: User
			}): string {
				return `${props.mapperRow.name} status - :${props.row.status}`
			}
		},
		{
			key: 'age',
			label: 'Вік юзера',
			getValueCb(props: {
				mapperRow: UserMapper
				row: User
			}): string {
				return `${props.mapperRow.age} status - :${props.row.status}`
			}
		}
	]
})
table.screensManager.setTargetScreenKey('docsScreen')


class DeleteUser extends AbstractActionRowButton<User, BmsTableContext, BmsActionsContext, BmsTableAppContext> implements IActionRowButton<User, BmsTableContext, BmsActionsContext, BmsTableAppContext> {
	public async run(props: {
		actionsContext: BmsActionsContext
		row: User
	}): Promise<void> {
		props.actionsContext.editUser(props.row)
	}
}

table.searchManager.addSearchField(new SearchField<User>((row) => row.name))

table.columnsManager
	.setRowsColumns([
		new RowColumn<User, Date>(
			'date',
			new DateField().configureRender((render) => {
				render.valueRenderConfig.setTransformValue((value, translate) => {
					return `${value.toLocaleDateString()} ${translate('list')}`
				})
			}),
			() => new Date()
		).setRowCellRenderDynamicStyleCb((row) => {
			return {
				backgroundColor: {
					xs:'red',
					lg:'green'
				}
			}
		})
			.setName('date')
			.setShowInTemplates()
		,
		new RowColumn<User, boolean>(
			'hide',
			new BooleanField()
				.configureRender((render) => render.valueRenderConfig.toText()),
			() => false
		).setName('hide').setShowInTemplates(),
		new RowColumn<User, number>(
			'age',
			new NumberField()
				.configureOperations((operations) => {
					operations.sumOperation.setEnabled()
					operations.minOperation.setEnabled()
					operations.maxOperation.setEnabled()
					operations.averageOperation.setEnabled()
				}),
			(row) => row.age
		).setName('age').setShowInTemplates().setShowInCustomColumns(),
		new RowColumn<User, string>(
			'name',
			new StringField(),
			(row) => row.name
		).setName('name').setShowInTemplates(),
		new RowColumn<User, string>(
			'status',
			new StringField().configureRender((render) => {
				render.valueRenderConfig.setTransformValue((value, translate) => {
					return `${value} = hello , ${translate('next')}`
				})
			}),
			(row) => row.status
		)
			.setName('status')
			.setShowInTemplates(),
		new RowColumn<User, string>(
			'type',
			new StringField(),
			(row) => row.type
		).setName('type').setShowInTemplates(),
		new RowColumn<User, {
			type: string
			name: number
		}>(
			'info',
			new ObjectField({
				type: new StringField().setName('type'),
				name: new NumberField().setName('name')
			}).setShowInPopover().setName('info'),
			(row) => {
				return {
					type: row.type,
					name: 1
				}
			}
		).setName('info'),
		new RowColumn<User, {
			type: string
			name: number
		}[]>(
			'info2',
			new ArrayField(new ObjectField({
				type: new StringField().setName('type'),
				name: new NumberField().setName('name')
			})).setName('info').configureRender((render) => {
				render.valueRenderConfig.setShowInPopover()
			}),
			(row) => {
				return [{
					type: row.type,
					name: 1
				}]
			}
		).setName('info'),
	])
	.setHeadColumns([
		new HeadColumn<User>().setName('date'),
		new HeadColumn<User>().setName('hide'),
		new HeadColumn<User>()
			.setName('age')
			.setSortableValue(new SortableValue('age', (row) => row.age))
		,
		new HeadColumn<User>()
			.setName('Імя'),
		new HeadColumn<User>().setName('тип'),
		new HeadColumn<User>().setName('status'),
		new HeadColumn<User>().setName('info'),
		new HeadColumn<User>().setName('info'),
	])
	.setGroupColumns([
		new GroupColumn<User>('type', (row) => row.type).setName('Тип'),
		new GroupColumn<User>('status', (row) => row.status).setName('status'),
	])
	.setRowActionColumns([
		new RowActionColumn<User, BmsTableContext, BmsActionsContext, BmsTableAppContext>().setActionButtons([
			new DeleteUser().setIcon('edit').setTooltip('Видалити'),
			new DeleteUser().setIcon('delete').setTooltip('Видалити'),
			new DeleteUser().setIcon('history').setTooltip('Видалити'),
			new DeleteUser().setIcon('info').setTooltip('Видалити')
		])
	])


const USERS: User[] = [
	{
		id: 1,
		name: 'timon',
		age: 2,
		type: 'one',
		status: 'red',
		info: {
			test: '10'
		}
		
	},
	{
		id: 2,
		name: 'pumba',
		age: 5,
		type: 'one',
		status: 'red',
		info: {
			test: '20'
		}
	},
	{
		id: 3,
		name: 'timon 2',
		age: 3,
		type: 'two',
		status: 'red',
		info: {
			test: '30'
		}
	},
	{
		id: 4,
		name: 'pumba 2',
		age: 7,
		type: 'two',
		status: 'red',
		info: {
			test: '40'
		}
	},
	{
		id: 5,
		name: 'timon',
		age: 2,
		type: 'one',
		status: 'yellow',
		info: {
			test: '50'
		}
	},
	{
		id: 6,
		name: 'pumba',
		age: 5,
		type: 'one',
		status: 'red',
		info: {
			test: '60'
		}
	},
	{
		id: 7,
		name: 'timon 2',
		age: 3,
		type: 'two',
		status: 'green',
		info: {
			test: '70'
		}
	},
	{
		id: 8,
		name: 'pumba 2',
		age: 7,
		type: 'two',
		status: 'red',
		info: {
			test: '80'
		}
	},
	{
		id: 9,
		name: 'pumba',
		age: 5,
		type: 'one',
		status: 'green',
		info: {
			test: '90'
		}
	},
	{
		id: 10,
		name: 'timon 2',
		age: 3,
		type: 'two',
		status: 'red',
		info: {
			test: '100'
		}
	},
	{
		id: 11,
		name: 'pumba 2',
		age: 7,
		type: 'two',
		status: 'green',
		info: {
			test: '111'
		}
	}
]


const root = ReactDOM.createRoot(document.getElementById('root') as any)


const Test = () => {
	
	const [openEditUserForm, setOpenEditUserForm] = useState<boolean>(false)
	const [targetUser, setTargetUser] = useState<any>(null)
	const [count, setcount] = useState<number>(1)
	
	const actionsContext: BmsActionsContext = useMemo(() => {
		return {
			editUser(user: User) {
				setOpenEditUserForm(true)
				setTargetUser(user)
			}
		}
	}, [])
	
	
	return (
		<BmsTableView
			table={table}
			rows={USERS}
			actionsContext={actionsContext}
			tableKey={'test_users'}
			tableContext={{
				test: '1'
			}}
		/>
	)
}
root.render(
	React.createElement(Test, {
		table,
	}),
)