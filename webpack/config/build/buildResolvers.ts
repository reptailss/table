import {Configuration} from 'webpack';
import {BuildOptions} from './types/types';

export function buildResolvers(options: BuildOptions): Configuration['resolve'] {
	return {
		extensions: ['.tsx', '.ts', '.js', '.jsx'],
		alias: {
			'@client': `${options.paths.src}/client`,
			'@columns': `${options.paths.src}/columns`,
			'@contextData': `${options.paths.src}/contextData`,
			'@customColumns': `${options.paths.src}/customColumns`,
			'@docs': `${options.paths.src}/docs`,
			'@exports': `${options.paths.src}/exports`,
			'@fields': `${options.paths.src}/fields`,
			'@groupsManager': `${options.paths.src}/groupsManager`,
			'@operations': `${options.paths.src}/operations`,
			'@pageable': `${options.paths.src}/pageable`,
			'@row': `${options.paths.src}/row`,
			'@screens': `${options.paths.src}/screens`,
			'@searcher': `${options.paths.src}/searcher`,
			'@selectedGroups': `${options.paths.src}/selectedGroups`,
			'@selectedRows': `${options.paths.src}/selectedRows`,
			'@sortable': `${options.paths.src}/sortable`,
			'@table': `${options.paths.src}/table`,
			'@templates': `${options.paths.src}/templates`,
			'@translations': `${options.paths.src}/translations`,
			'@sx': `${options.paths.src}/client/system/sx/index.ts`,
			
		},
		fallback: {'fs': false, 'crypto': false},
	};
}
