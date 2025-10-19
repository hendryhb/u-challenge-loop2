let text = " I believe I can code ";

// code here
let counter = 0
let onlySpaces = true;
// console.log(text[0])
// console.log(text[text.length -1])

for (let i = 0; i < text.length; i++) {
	if (text[i] !== " ") {
		onlySpaces = false;
		break;
	}
}

if (text.length === 0 || onlySpaces) {
	console.log("No word found")
} else {
	for (let j = 0; j < text.length; j++) {
		let perChar = text[j]
		let prevChar = text[j - 1];

		if (perChar !== " " && (j == 0 || prevChar === " ")) {
			counter += 1
		}
	}
	console.log("Found words: ", counter)
}