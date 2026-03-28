function isPalindrome(str) {
  const cleanStr = str.toLowerCase().replaceAll(' ', '');
  const reversedStr = cleanStr.split('').reverse().join('');
  
  return cleanStr === reversedStr;
}

console.log(isPalindrome("racecar")); 
console.log(isPalindrome("Hello"));   
console.log(isPalindrome("A man a plan a canal Panama")); 