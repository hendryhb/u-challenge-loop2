let word = "defined";
// tram mart ; reacecar; defined

// code here
let isPalindrome = true;
// let left = 0;
// let right = word.length -1;
// console.log(left, right);
// 
// while (left < right) {
// 	if (word[left] !== word[right]) {
// 		console.log(word[left], word[right]);
// 		isPalindrome = false;
// 		break;
// 	}
// 	left ++;
// 	right --;
	
// }
// console.log(isPalindrome);

// ========for loop version ========
let reversed = "";

for (let i = word.length - 1 ; i >= 0; i--) {
	// console.log(word[i], "<<word[i]");
	reversed += word[i];
	// console.log(reversed);
}
if (reversed === word) {
	isPalindrome = true;
	console.log(isPalindrome, "->", word, "===", reversed);
} else {
	isPalindrome = false;
	console.log(isPalindrome, "->", word, "!=", reversed);
}