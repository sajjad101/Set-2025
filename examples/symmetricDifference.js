const setA = new Set([1, 2, 3]);
const setB = new Set([3, 4]);

const symmetricDiffSet = setA.symmetricDifference(setB);

console.log(symmetricDiffSet); // Set {1, 2, 4}

// .............................................


const teamA = new Set(["Ali", "Sara", "John"]);
const teamB = new Set(["Sara", "Mike", "John"]);

const nonSharedMembers = teamA.symmetricDifference(teamB);

console.log(nonSharedMembers); 
// Set {"Ali", "Mike"}

// Before symmetricDifference, we had:

Set.prototype.symmetricDifference = function(otherSet) {
  const diffA = new Set([...this].filter(x => !otherSet.has(x)));
  const diffB = new Set([...otherSet].filter(x => !this.has(x)));
  return new Set([...diffA, ...diffB]);
};

const a = new Set([1,2,3]);
const b = new Set([3,4]);
console.log(a.symmetricDifference(b)); // Set {1,2,4}