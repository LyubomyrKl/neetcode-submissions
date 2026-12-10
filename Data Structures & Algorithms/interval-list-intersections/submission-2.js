class Solution {
    /**
     * @param {number[][]} firstList
     * @param {number[][]} secondList
     * @return {number[][]}
     */
    intervalIntersection(firstList, secondList) {
        let pointer1 = 0,
        pointer2 = 0

        const res = [];
        while(firstList[pointer1] && secondList[pointer2]){
            const [startA, endA] = firstList[pointer1];
            const [startB, endB] = secondList[pointer2];

            const start = Math.max(startA, startB);
            const end = Math.min(endA, endB);

            if(start <= end){
                res.push([start, end]);
            }

            if (endA < endB) {
                pointer1++;
            } else {
                pointer2++;
            }

        }

        return res;
    }
}
