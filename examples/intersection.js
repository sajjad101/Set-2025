const setA = new Set([1, 2, 3]);
const setB = new Set([2, 3, 4]);

const intersectionSet = setA.intersection(setB);

console.log(intersectionSet); // Set {2, 3}

//.............................................

const userAInterests = new Set(["AI", "Blockchain", "Gaming", "Music"]);
const userBInterests = new Set(["Gaming", "Music", "Cooking", "AI"]);

const commonInterests = userAInterests.intersection(userBInterests);

console.log(commonInterests); 
// Set { 'AI', 'Gaming', 'Music' }

// Before intersection, we had:

Set.prototype.intersection = function(otherSet) {
  return new Set([...this].filter(x => otherSet.has(x)));
};

const a = new Set([1,2,3]);
const b = new Set([2,3,4]);
console.log(a.intersection(b)); // Set {2,3}