// Global defaults one may want to configure
export default {
	gamut_mapping: "css",
	precision: 5,
	deltaE: "76", // Default deltaE method
	/**
	 * Default chromatic adaptation transform (CAT) for conversions between
	 * color spaces with different white points, e.g. "CAT16".
	 * If undefined, the built-in Bradford matrices are used for D50 ⇔ D65.
	 * Can be overridden per conversion via the `adaptation` option.
	 * @type {string | undefined}
	 */
	adaptation: undefined,
	verbose: globalThis?.process?.env?.NODE_ENV?.toLowerCase() !== "test",
	warn: function warn (msg) {
		if (this.verbose) {
			globalThis?.console?.warn?.(msg);
		}
	},
};
