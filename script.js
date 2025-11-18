// Что такое палиндром?
// Палиндром — это слово или фраза, которая читается одинаково
// слева направо и справа налево.
// Примеры: "madam", "level", "racecar".

function isPalindrome(s){
  const normalized = s.toLowerCase().replace();

  let left = 0
  let right = normalized.length - 1;

  for (let i = 0; i < normalized.length /2; i++) {
    if(normalized[left] !== normalized[right]) return false;
    left++
    right--    
  }
  return true;
}
console.log(isPalindrome("madam"))//Palindrome
console.log(isPalindrome("hello"))
console.log(isPalindrome("racecar"))//Palindrome