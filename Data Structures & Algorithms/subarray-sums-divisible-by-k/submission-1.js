class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number}
     */
    subarraysDivByK(nums, k) {
        const map = new Map(); // rest => count;
        map.set(0, 1);

        let currSum = 0;
        let res = 0;

        for(let num of nums){
            currSum += num;
            
            const rest = ((currSum % k) + k) % k;

            res += map.get(rest) || 0

            map.set(rest, (map.get(rest) || 0) + 1)
        }


        return res 
    }
}
