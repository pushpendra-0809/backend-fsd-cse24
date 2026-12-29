// Experiment 1 (Part 3): Visualize the Node.js Event Loop
// Demonstrates execution order of synchronous code, process.nextTick, Promise, setTimeout, and setImmediate

console.log("1. Start (Synchronous)");

setTimeout(() => {
  console.log("5. setTimeout (Timers Phase - 0ms)");
}, 0);

setImmediate(() => {
  console.log("6. setImmediate (Check Phase)");
});

Promise.resolve().then(() => {
  console.log("4. Promise.then (Microtask Queue)");
});

process.nextTick(() => {
  console.log("3. process.nextTick (NextTick Queue - highest microtask priority)");
});

console.log("2. End (Synchronous)");
