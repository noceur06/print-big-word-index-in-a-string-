// "this is a big string with the big word repeating the big string"

function printIndexOfBig(string) {
  let result = [];
  for (let i = 1; i < string.length; i++) {
    if (string.slice(i, i + 3) === "big") {
      result.push(i);
    }
  }

  if (result.length === 1) {
    console.log(`the first index of big is ${result[0]}`);
  } else if (result.length === 2) {
    console.log(`the first index of big is ${result[0]}`);
    console.log(`the second index of big is ${result[1]}`);
  } else if (result.length >= 3) {
    console.log(`the first index of big is ${result[0]}`);
    console.log(`the second index of big is ${result[1]}`);
    console.log(`the third index of big is ${result[2]}`);
  } else {
    throw new Error("the big does not exist");
  }

  return result;
}

console.log(
  printIndexOfBig(
    "this is a big string with the big word repeating the big string"
  )
);
