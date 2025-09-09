import TableRow from '@tiptap/extension-table-row';


export const TableRowNodeDocTemplateGenerator = TableRow.extend({
	addAttributes() {
		return {
			templateFields: {
				default: [],
				parseHTML: (element) => JSON.parse(element.getAttribute('data-templateFields') || '[]'),
				renderHTML: (attributes) => ({
					'data-templateFields': JSON.stringify(attributes.templateFields),
				}),
			},
			isGroupTemplateHead: {
				default: false,
				parseHTML: (element) => JSON.parse(element.getAttribute('data-isGroupTemplateHead') || 'false'),
				renderHTML: (attributes) => ({
					'data-isGroupTemplateHead': JSON.stringify(attributes.isGroupTemplateHead),
				}),
			},
			isGroupTemplateRow: {
				default: false,
				parseHTML: (element) => JSON.parse(element.getAttribute('data-isGroupTemplateRow') || 'false'),
				renderHTML: (attributes) => ({
					'data-isGroupTemplateRow': JSON.stringify(attributes.isGroupTemplateRow),
				}),
			},
			templateContext: {
				default: '',
				parseHTML: (element) => element.getAttribute('data-templateContext'),
				renderHTML: (attributes) => {
					const backgroundColor = getBgColor(attributes as {
						templateContext: string
						isGroupTemplateHead: boolean
						isGroupTemplateRow: boolean
					});
					const color = attributes.templateContext ? 'color: black;' : '';
					return {
						'data-templateContext': attributes.templateContext,
						style: `${backgroundColor} ${color}`,
					};
				},
			},
		};
	},
});


const getBgColor = (attr: {
	templateContext: string
	isGroupTemplateHead: boolean
	isGroupTemplateRow: boolean
}) => {
	if (!attr.templateContext) {
		return ''
	}
	if (attr.isGroupTemplateHead) {
		return 'background-color: #787878;'
	}
	if (attr.isGroupTemplateRow) {
		return 'background-color: #ffa94d;'
	}
	
	return 'background-color: #FF7F50;'
}