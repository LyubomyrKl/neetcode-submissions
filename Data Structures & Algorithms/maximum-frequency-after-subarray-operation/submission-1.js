class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number}
     */
    maxFrequency(nums, k) {
         const cnt = new Map();
        let res = 0;
        for (const num of nums) {
            const prev = Math.max(cnt.get(num) || 0, cnt.get(k) || 0);
            cnt.set(num, prev + 1);
            res = Math.max(res, cnt.get(num) - (cnt.get(k) || 0));
        }
        return (cnt.get(k) || 0) + res;
    }
}
