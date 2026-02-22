const setA = new Set([1, 2, 3]);
const setB = new Set([3, 4, 5]);

const unionSet = setA.union(setB);

console.log(unionSet); // Set {1, 2, 3, 4, 5}

//.............................................

const blog1Tags = new Set(["JavaScript", "ES2025", "WebDev"]);
const blog1Categories = new Set(["Frontend", "Tutorial"]);

const blog2Tags = new Set(["React", "JavaScript", "WebDev"]);
const blog2Categories = new Set(["Tutorial", "Guide"]);

const allTags = blog1Tags.union(blog2Tags); 
const allCategories = blog1Categories.union(blog2Categories);

console.log(allTags); 
// Set { 'JavaScript', 'ES2025', 'WebDev', 'React' }

console.log(allCategories); 
// Set { 'Frontend', 'Tutorial', 'Guide' }


// Before union, we had:

Set.prototype.union = function(otherSet) {
  return new Set([...this, ...otherSet]);
};

const a = new Set([1,2,3]);
const b = new Set([3,4,5]);
console.log(a.union(b)); // Set {1,2,3,4,5}