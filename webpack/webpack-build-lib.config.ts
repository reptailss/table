import path from 'path';
import {buildPlugins} from "./config/build/buildPlugins";
import {buildLoaders} from "./config/build/buildLoaders";
import webpack from "webpack";


export default (): webpack.Configuration => {
	
	const src = path.resolve(process.cwd(), 'src')
	return {
		mode: 'production',
		entry: {
			index: './src/index.ts',
		},
		output: {
			path: path.resolve(__dirname, '../', 'dist'),
			filename: '[name].js',
			library: {
				name: 'os-table',
				type: 'umd',
			},
			globalObject: 'this',
			clean: true,
		},
		externals: {
			react: {
				commonjs: "react",
				commonjs2: "react",
				amd: "react",
				root: "React",
			},
			"react-dom": {
				commonjs: "react-dom",
				commonjs2: "react-dom",
				amd: "react-dom",
				root: "ReactDOM",
			},
			"@mui/material": "@mui/material",
			"@mui/icons-material": "@mui/icons-material",
			"@emotion/react": "@emotion/react",
			"@emotion/styled": "@emotion/styled"
		},
		resolve: {
			extensions: ['.ts', '.tsx', '.js'],
			alias: {
				'@client': `${src}/client`,
				'@columns': `${src}/columns`,
				'@contextData': `${src}/contextData`,
				'@customColumns': `${src}/customColumns`,
				'@docs': `${src}/docs`,
				'@exports': `${src}/exports`,
				'@fields': `${src}/fields`,
				'@groupsManager': `${src}/groupsManager`,
				'@operations': `${src}/operations`,
				'@pageable': `${src}/pageable`,
				'@row': `${src}/row`,
				'@screens': `${src}/screens`,
				'@searcher': `${src}/searcher`,
				'@selectedGroups': `${src}/selectedGroups`,
				'@selectedRows': `${src}/selectedRows`,
				'@sortable': `${src}/sortable`,
				'@table': `${src}/table`,
				'@templates': `${src}/templates`,
				'@translations': `${src}/translations`,
				'@sx': `${src}/client/system/sx/index.ts`,
			},
		},
		plugins: buildPlugins({
			mode: 'production',
		}),
		module: {
			rules: buildLoaders({
				mode: 'production'
			}),
		},
	};
	
}

