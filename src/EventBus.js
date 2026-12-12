class EventBus {
	constructor() {
		this.list = new Map();
	}

	on(event, listener) {
		if (!event || typeof event !== "string")
			throw new TypeError("This event must be a not empty String");

		if (!listener || typeof listener !== "function")
			throw new TypeError("This listener must be a Function");

		if (this.list.has(event)) {
			const listeners = this.list.get(event);
			if (!listeners.includes(listener)) listeners.push(listener);
		} else this.list.set(event, [listener]);
	}

	async emit(event, ...args) {
		if (this.list.has(event)) {
			const listeners = this.list.get(event);
			for (const listener of listeners) {
				await listener(...args);
			}
		}
	}

	off(event, listener) {
		if (this.list.has(event)) {
			const listeners = this.list.get(event);
			const index = listeners.findIndex((l) => l === listener);
			if (index !== -1) listeners.splice(index, 1);

			if (listeners.length === 0) this.list.delete(event);
		}
	}

	listeners(event) {
		return [...(this.list.get(event) ?? [])];
	}
}

const bus = new EventBus();

const listener1 = () => console.log("Listener 1");
const listener2 = () => console.log("Listener 2");
const listener3 = () => console.log("Listener 3");

//TEST DE SUSCRIPCION
bus.on("user", listener1);
// bus.on("user:created", listener2);
// bus.on("user:deleted", listener3);

// console.log(bus.list);
// console.log(bus.list.get("user:created").length);
// console.log(bus.list.get("user:deleted").length);

//TEST DE ELIMINACION
// bus.off("user:created", listener1);

// console.log(bus.list.get("user:created").length);

//TEST PARA ELIMINACION DE DUPLICADOS
// bus.on("user:created", listener1);
// bus.on("user:created", listener1);
// bus.off("user:created", listener1);
// console.log(bus.list.get("user:created").length);

export default EventBus;
