import {ModuleOptions} from "webpack";

import {Mode} from "./types/types";
import {buildBabelLoader} from "./babel/buildBabelLoader";

export function buildLoaders({mode}: {
	mode: Mode
}): ModuleOptions['rules'] {
	
	const isDev = mode === 'development'
	
	
	const babelLoader = buildBabelLoader({mode});
	
	const cssLoader = {
		test: /\.css$/,
		use: [
			{
				loader: 'style-loader',
			},
			{
				loader: 'css-loader',
				options: {
					sourceMap: isDev,
					importLoaders: 2,
				},
			},
		],
	}
	
	const scssLoader = {
		test: /\.scss$/,
		use: [
			{
				loader: 'style-loader',
				options: {
					sourceMap: isDev,
				},
			},
			{
				loader: 'css-loader',
				options: {
					sourceMap: isDev,
					importLoaders: 3,
				},
			},
			{
				loader: 'sass-loader',
				options: {
					sourceMap: isDev,
				},
			},
		],
	}
	
	
	return [
		cssLoader,
		scssLoader,
		babelLoader,
	]
}
