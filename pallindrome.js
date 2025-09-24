function isPallindorme(word, index, length) {
  if (index === Math.floor(length / 2)) {
    return true;
  }
  return (
    word[index] === word[length - index - 1] &&
    isPallindorme(word, index + 1, length)
  );
}

console.log(isPallindorme("abcdcba", 0, 7));
const word1 = "abcba";
