const setA = new Set([1, 2]);
const setB = new Set([1, 2, 3]);

console.log(setA.isSubsetOf(setB)); // true
console.log(setB.isSubsetOf(setA)); // false

// .................................................

const internSkills = new Set(["HTML", "CSS"]);
const teamSkills = new Set(["HTML", "CSS", "JavaScript", "React"]);

console.log(internSkills.isSubsetOf(teamSkills)); // true
console.log(teamSkills.isSubsetOf(internSkills)); // false

// Before isSubsetOf, we had:

Set.prototype.isSubsetOf = function(otherSet) {
  return [...this].every(x => otherSet.has(x));
};

const a = new Set([1,2]);
const b = new Set([1,2,3]);
console.log(a.isSubsetOf(b)); // true