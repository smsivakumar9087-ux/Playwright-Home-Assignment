// Example 1 & 2

function lengthOfLastWord(s) {
  const trimmed = s.trim();
  const words = trimmed.split(" ").filter(word => word.length > 0);
  const lastWord = words[words.length - 1];
  const length = lastWord.length;
  return length;
}
console.log(lengthOfLastWord("Hello World"));          // 5
console.log(lengthOfLastWord(" fly me to the moon "));  // 4


// Example 3

function isAnagram(str1, str2) {
  const clean1 = str1.split(" ").join("").toLowerCase();
  const clean2 = str2.split(" ").join("").toLowerCase();
  const sorted1 = clean1.split("").sort().join("");
  const sorted2 = clean2.split("").sort().join("");
  return sorted1 === sorted2;
}
console.log(isAnagram("listen", "silent")); // true
console.log(isAnagram("hello", "world"));   // false