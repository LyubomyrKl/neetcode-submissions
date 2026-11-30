class Solution {
    /**
     * @param {number[][]} bombs
     * @return {number}
     */
    maximumDetonation(bombs) {
        const n = bombs.length;
        const graph = Array.from({ length: n }, () => []); // bombi => neighborsThatCanDetonait[];

        for (let i = 0; i < n; i++) {
            const [x1, y1, r1] = bombs[i];

            for (let j = i + 1; j < n; j++) {
                const [x2, y2, r2] = bombs[j];
                const dx = x1 - x2;
                const dy = y1 - y2;
                const distSq = dx * dx + dy * dy;


                if (distSq <= r1 * r1) {
                    graph[i].push(j);
                }

                if (distSq <= r2 * r2) {
                    graph[j].push(i);
                }
            }
        }

        const dfs = (i, visit) => {
            if(visit.has(i)) return;

            visit.add(i);

            for(let nei of graph[i]){
                dfs(nei, visit);
            }

            return visit.size;
        }

        let res = 0;

        for(let i = 0; i < n; i++){
            res = Math.max(res, dfs(i, new Set()))
        }

        return res;


    }
}
