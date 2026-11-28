// import { defineEnvVars } from '@sveltejs/kit/env';

// // @migration-task Review dynamic environment variables. They accept missing values (`undefined`), add stricter validation where a value is required.
// export const variables = defineEnvVars({ RESEND_API_KEY: { schema: (input) => input } });



import { defineEnvVars } from '@sveltejs/kit/env';
// Optional: import * as v from 'valibot'; (or zod, arktype, etc.)

export const variables = defineEnvVars({
	// Private and dynamic by default (server-only, read at runtime)
	DATABASE_URL: {},
	RESEND_API_KEY: { },

	// Public (accessible in the browser) and static (inlined at build time)
	// SITE_NAME: {
	// 	public: true,
	// 	static: true
	// }
});