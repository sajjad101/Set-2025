const item = new Set([1, 2, 3]);

console.log(item.isSupersetOf(new Set([2, 3]))); // true


// Before isSupersetOf, we had:

Set.prototype.isSupersetOf = function(otherSet) {
  return [...otherSet].every(x => this.has(x));
};

const a = new Set([1,2,3]);
const b = new Set([2,3]);
console.log(a.isSupersetOf(b)); // true