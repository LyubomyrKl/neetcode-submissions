class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number}
     */
    maxFrequency(nums, k) {
        let totalK = 0;
        for (const n of nums) if (n === k) totalK++;

        let best = 0;  

        for(let v = 1; v <= 50; v++){
            if (v === k) continue;
            let cur = 0; // fresh Kadane for each v

            for (let j = 0; j < nums.length; j++) {
                const score = nums[j] === v ? 1 : nums[j] === k ? -1 : 0;
                cur = Math.max(0, cur + score);
                best = Math.max(best, cur);
            }
        }

        return totalK + best;
    }
}