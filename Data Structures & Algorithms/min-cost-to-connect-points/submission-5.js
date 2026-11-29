class Solution {
    /**
     * @param {number[][]} points
     * @return {number}
     */
    minCostConnectPoints(points) {
        const minDist = new Array(points.length).fill(Infinity);
        const inTree = new Array(points.length).fill(false);

        minDist[0] = 0;

        let total = 0;

        for (let i = 0; i < points.length; i++) {
            const u = this.findMinimumIndex(minDist, inTree);   // pass inTree

            total += minDist[u];
            inTree[u] = true;

            // u is in the tree now, so it may be a closer connection for every node outside
            for (let v = 0; v < points.length; v++) {
                if (inTree[v]) continue;
                const d = this.computeDistance(points[u], points[v]);
                if (d < minDist[v]) minDist[v] = d;
            }
        }

        return total;
    }

    computeDistance(a, b) {
        return Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]);
    }

    findMinimumIndex(minDist, inTree) {
        let minI = -1;
        for (let i = 0; i < minDist.length; i++) {
            if (inTree[i]) continue;
            if (minI === -1 || minDist[i] < minDist[minI]) minI = i;
        }
        return minI;
    }
}