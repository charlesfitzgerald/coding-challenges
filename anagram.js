function isAnagram(a, b) {
  const norm = (s) => s.toLowerCase().split("").sort().join("");
  return norm(a) === norm(b);
}
