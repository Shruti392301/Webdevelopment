// The Vowel Counter:
//    You need to create a function that counts the number of vowels in a given string. Consider both uppercase and lowercase vowels.


function countVowels(a) {
   a = a.toLowerCase();
   let count = 0;
   for (let i = 0; i < a.length; i++) {
      if (["a", "e", "i", "o", "u"].includes(a[i])) {
         count++;
      }
   }
   return count;
}
console.log(countVowels("appleicecreamorangeumbrela"));