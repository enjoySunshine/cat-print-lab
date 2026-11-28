/**
 * Relative luminance
 */
import get from "./get.js";
import set from "./set.js";
import xyz_d65 from "./spaces/xyz-d65.js";

/** @import { ColorTypes, AdaptOptions } from "./types.js" */

/**
 * @param {ColorTypes} color
 * @param {AdaptOptions} [options] Options for the conversion to XYZ D65,
 * e.g. `adaptation` to select the chromatic adaptation transform
 * @returns {number}
 */
export function getLuminance (color, options) {
	// Assume getColor() is called on color in get()
	return get(color, [xyz_d65, "y"], options);
}

/**
 * @param {ColorTypes} color
 * @param {number | ((coord: number) => number)} value
 */
export function setLuminance (color, value) {
	// Assume getColor() is called on color in set()
	set(color, [xyz_d65, "y"], value);
}

/**
 * @param {typeof import("./color.js").default} Color
 */
export function register (Color) {
	Object.defineProperty(Color.prototype, "luminance", {
		get () {
			return getLuminance(this);
		},
		set (value) {
			setLuminance(this, value);
		},
	});
}
