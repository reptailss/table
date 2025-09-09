import path from 'path';
import {buildWebpack} from "./config/build/buildWebpack";
import {BuildPaths} from "./config/build/types/types";


export default () => {
	
	const paths: BuildPaths = {
		output: path.resolve(__dirname, '../build'),
		entry: path.resolve(__dirname, '../src', 'dev', 'dev.tsx'),
		public: path.resolve(__dirname, '../public'),
		html: path.resolve(__dirname, '../public', 'index.html'),
		favicon: path.resolve(__dirname, '../public', 'favicon.ico'),
		src: path.resolve(__dirname, '../src'),
		publicPath: '/',
	}
	
	return buildWebpack({
		port: 3094,
		mode: 'development',
		paths,
		envType: 'development'
	})
	
}

