let numeric = "122";

// code here
while (true) {
	let tempString = numeric.toString();
	// console.log(tempString, "<< tempString");
	let reversed = "";
	
	for (let i = tempString.length -1; i >= 0; i--) {
		reversed += tempString[i];
	}
	
	if (reversed === tempString) {
		let newNumeric = Number(reversed);
		console.log("Found palindrome:", newNumeric);
		break;
	}
	numeric ++;
	// console.log(numeric, "<< numeric incremented" );
}



