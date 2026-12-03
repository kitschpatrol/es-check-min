import { knipConfig } from '@kitschpatrol/knip-config'

export default knipConfig({
	ignore: ['test/assets/**/*', 'test/assets-failing/**/*'],
	ignoreDependencies: [
		'es-check', // The es-check binary is invoked dynamically
		'tslib',
	],
})
