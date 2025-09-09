import {Configuration} from "webpack";
import MiniCssExtractPlugin from "mini-css-extract-plugin";
import {BuildPaths, EnvType, Mode} from "./types/types";
import ForkTsCheckerWebpackPlugin from "fork-ts-checker-webpack-plugin";
import ReactRefreshWebpackPlugin from "@pmmmwh/react-refresh-webpack-plugin";
import NodePolyfillPlugin from "node-polyfill-webpack-plugin";
import HtmlWebpackPlugin from "html-webpack-plugin";

export function buildPlugins({mode, paths}: {
	paths?: BuildPaths
	mode: Mode
}): Configuration['plugins'] {
	const isDev = mode === 'development';
	
	const plugins: Configuration['plugins'] = [
		new MiniCssExtractPlugin(),
		new NodePolyfillPlugin(),
	
	]
	
	if (paths) {
		plugins.push(new HtmlWebpackPlugin({
			template: paths.html,
			favicon: paths.favicon,
		}),)
	}
	if (isDev) {
		plugins.push(new ForkTsCheckerWebpackPlugin())
		plugins.push(new ReactRefreshWebpackPlugin())
	}
	
	return plugins;
}
