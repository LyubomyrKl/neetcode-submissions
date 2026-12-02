class Solution {
    /**
     * @param {number[][]} heights
     * @return {number}
     */
    minimumEffortPath(heights) {
       const ROWS = heights.length;
        const COLS = heights[0].length;
        const directions = [[1, 0], [0, 1], [-1, 0], [0, -1]];

        const dp = Array.from({ length: ROWS }, () => new Array(COLS).fill(Infinity));
        dp[ROWS - 1][COLS - 1] = 0;

        const heap = new MinPriorityQueue((x) => x[0]);
        heap.enqueue([0, ROWS - 1, COLS - 1]);

        while (!heap.isEmpty()) {
            const [effort, r, c] = heap.dequeue();
            
            for (const [dr, dc] of directions) {
                const nr = r + dr;
                const nc = c + dc;
                if (nr < 0 || nc < 0 || nr >= ROWS || nc >= COLS) continue;

                const diff = Math.abs(heights[r][c] - heights[nr][nc]);
                const next = Math.max(effort, diff);  // biggest step, not the sum

                if (next < dp[nr][nc]) {              // push only on improvement
                    dp[nr][nc] = next;
                    heap.enqueue([next, nr, nc]);
                }
            }
        }
        return dp[0][0];
    }
}
