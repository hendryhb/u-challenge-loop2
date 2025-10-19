let text = "I love Javascript";

// code here
let findVowel = "aeiouAEIOU";
let replacedString = "$"
let result = ""
for (i = 0; i < text.length; i++) {
	// if (findVowel.indexOf(text[i]) !== -1) {
	// 	console.log(text[i]);
	// }  // built-in is not allowed
	let perTextChar = text[i]

	for (let j = 0; j < findVowel.length; j++) {
		if (perTextChar === findVowel[j]) {
			perTextChar = replacedString
			// console.log(perTextChar)
			break;
		}
	}
	result += perTextChar
}
console.log(result)
