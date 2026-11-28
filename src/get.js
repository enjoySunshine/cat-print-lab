import ColorSpace from "./ColorSpace.js";
import getAll from "./getAll.js";
import getColor from "./getColor.js";

/** @import { ColorTypes, Ref, AdaptOptions } from "./types.js" */

/**
 * @param {ColorTypes} color
 * @param {Ref} prop
 * @param {AdaptOptions} [options]
 * @returns {number}
 */
export default function get (color, prop, options) {
	color = getColor(color);

	if (prop === "alpha") {
		return color.alpha ?? 1;
	}

	let { space, index } = ColorSpace.resolveCoord(prop, color.space);
	let coords = getAll(color, { ...options, space });
	return coords[index];
}
