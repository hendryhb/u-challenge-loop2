let input = 0 / "0";

// code here
console.log(typeof input, "<<type of input");
if (
  input === 0 ||
  input === "" ||
  typeof input === "undefined" ||
  input === null ||
  (typeof input === "number" && isNaN(input))) {
  console.log("Invalid data");
} else if (typeof input === "string") {
  console.log(`Username is ${input}`);
} else if (typeof input === "number") {
  console.log(`User age: ${input}`);
} else if (typeof input === "false") {
  console.log("Cannot proceed without agreement");
} else {
  console.log("Thank you for agreeing");
}
