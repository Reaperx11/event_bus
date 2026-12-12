import test from "node:test";
import assert from "node:assert/strict";

import EventBus from "../src/EventBus.js";

test("EventBus constructor", () => {
	const bus = new EventBus();

	assert.ok(bus.list instanceof Map);
	assert.equal(bus.list.size, 0);
});

test("EventBus on", () => {
	const bus = new EventBus();

	const one = () => 1;
	bus.on("message", one);
	bus.on("message", one);

	const listener = bus.listeners("message")

	assert.equal(listener.length , 1);
	assert.ok(listener.includes(one));
});
