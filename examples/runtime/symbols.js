const rank = Symbol.for("rank");
const entries = [
  {name: "apple", [rank]: 2},
  {name: "pear", [rank]: 1},
  {name: "lime", [rank]: 2}
];
entries.sort(function(a, b) { return a[rank] - b[rank]; });
const names = entries.map(function(entry) { return entry.name; });
console.log(names.join(", "));
console.log(Symbol.keyFor(rank));
