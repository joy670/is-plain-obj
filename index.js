export default function isPlainObject(value) {
	if (typeof value !== 'object' || value === null) {
		return false;
	}

	const prototype = Object.getPrototypeOf(value);
	// A cross-realm plain object's prototype is that realm's `Object.prototype`:
	// its own prototype is `null`, and its `constructor` points back to it. Checking
	// the constructor avoids treating objects with an arbitrary null-prototype
	// prototype (e.g. `Object.create(Object.create(null))`) as plain.
	const isCrossRealmPlainObjectPrototype = prototype !== null
		&& Object.getPrototypeOf(prototype) === null
		&& typeof prototype.constructor === 'function'
		&& prototype.constructor.prototype === prototype;
	return (prototype === null || prototype === Object.prototype || isCrossRealmPlainObjectPrototype) && !(Symbol.toStringTag in value) && !(Symbol.iterator in value);
}
