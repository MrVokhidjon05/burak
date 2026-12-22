function reverseSentence(sentence: string): 
string {
  return sentence
    .split(" ")
    .map((word) => word.split("").reverse().join(""))
    .join(" ");
}

console.log(reverseSentence("Nima gap bo'talog'im!"));
