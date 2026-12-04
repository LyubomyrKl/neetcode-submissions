class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMaxLength(nums) {
       let currentDiff = 0, 
            res = 0;
        
        const diffs = new Map(); // diff -> idx
        diffs.set(0, -1)
        for(let i = 0; i < nums.length; i++){   
            const num = nums[i]
            
            num === 0 ? currentDiff-- : currentDiff++;

            if(diffs.has(currentDiff)){
                res = Math.max(res, i - diffs.get(currentDiff));
            } else {
                diffs.set(currentDiff, i)
            }
        }

        return res;
    }
}
