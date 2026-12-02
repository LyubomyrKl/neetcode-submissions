class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    findTargetSumWays(nums, target) {
      
       const n = nums.length;
        const total = nums.reduce((i, a) => i + a, 0);
        if (target > total || target < -total) return 0;
        
        let next = new Map();                       // row i + 1: sum → ways
        for (let v = -total; v <= total; v++) next.set(v, 0);
        next.set(0, 1);                             // no numbers left: only sum 0
        
        for (let i = n - 1; i >= 0; i--) {
            const cur = new Map();                  // row i
            for (let v = -total; v <= total; v++) {
                const plusItem = v - nums[i];
                const minusItem = v + nums[i];
                const plusWays  = plusItem >= -total ? next.get(plusItem) : 0;
                const minusWays = minusItem <= total ? next.get(minusItem) : 0;
                cur.set(v, plusWays + minusWays);
            }
            next = cur;
        }
        return next.get(target);
    }
}
