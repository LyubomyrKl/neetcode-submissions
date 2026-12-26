class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     */
    maxVowels(s, k) {

        const vowels = new Set(['a', 'e', 'i', 'o', 'u'])
        let pointer = 0;

        let maxVowels = 0;

        let vowelsCounter = 0;

        while (pointer < s.length) {
            if (pointer >= k && vowels.has(s[pointer - k])) vowelsCounter--;
            if (vowels.has(s[pointer++])) vowelsCounter++;
            maxVowels = Math.max(vowelsCounter, maxVowels);
        }

        return maxVowels;
    }
   
}
