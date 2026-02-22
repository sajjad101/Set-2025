const setA = new Set([1, 2]);
const setB = new Set([3, 4]);
const setC = new Set([2, 3]);

console.log(setA.isDisjointFrom(setB)); // true
console.log(setA.isDisjointFrom(setC)); // false

// .................................................

const morningShift = new Set(["Alice", "Bob", "Eve"]);
const eveningShift = new Set(["Charlie", "David", "Frank"]);
const mixedShift = new Set(["Bob", "George"]);

console.log(morningShift.isDisjointFrom(eveningShift)); // true
console.log(morningShift.isDisjointFrom(mixedShift)); // false

// Before isDisjointFrom, we had:

Set.prototype.isDisjointFrom = function(otherSet) {
  return ![...this].some(x => otherSet.has(x));
};

const a = new Set([1,2]);
const b = new Set([3,4]);
console.log(a.isDisjointFrom(b)); // true
