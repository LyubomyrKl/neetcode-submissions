class Solution {
    /**
     * @param {number[][]} intervals
     * @return {number}
     */
    removeCoveredIntervals(intervals) {
        intervals.sort((a, b) => a[0] - b[0]);
        let lastInterval = intervals[0];
        let head = 1;
        let res = 1;

        while(head < intervals.length){
            const [start, end] = intervals[head++];
            const [lastStart, lastEnd] = lastInterval;

            if(lastStart == start && lastEnd <= end){
                lastInterval = [start, end];
                continue;
            }
            
            if(lastStart <= start && end <= lastEnd) continue;

            lastInterval = [start, end]
            res++

        }
        return res;
    }
}
