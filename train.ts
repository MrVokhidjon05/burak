function palindromCheck(str: string): boolean {
  let left = 0;
  let right = str.length - 1;

  while (left < right) {
    if (str[left] !== str[right]) {
      return false;
    }
    left++;
    right--;
  }

  return true;
}


console.log(palindromCheck("dad"));   





// function getSquareNumbers(
//   numbers: number[]
// ): { number: number; square: number }[] {
//   return numbers.map((number) => ({ number, square: number * number }));
// }

// console.log(getSquareNumbers([198, 288, 323]));




// function reverseSentence(sentence: string): 
// string {
//   return sentence
//     .split(" ")
//     .map((word) => word.split("").reverse().join(""))
//     .join(" ");
// }

// console.log(reverseSentence("Nima gap bo'talog'im!"));


