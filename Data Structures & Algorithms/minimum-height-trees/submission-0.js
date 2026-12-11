class Solution {
    findMinHeightTrees(n, edges) {
        if (n === 1) return [0];

        const adj = Array.from({ length: n }, () => []);
        const degree = Array(n).fill(0);

        for (const [n1, n2] of edges) {
            adj[n1].push(n2);
            adj[n2].push(n1);

            degree[n1]++;
            degree[n2]++;
        }

        const queue = [];

        for (let i = 0; i < n; i++) {
            if (degree[i] === 1) {
                queue.push(i);
            }
        }

        let head = 0;
        let remaining = n;

        while (remaining > 2) {
            const len = queue.length - head;
            remaining -= len;

            for (let i = 0; i < len; i++) {
                const node = queue[head++];

                for (const nei of adj[node]) {
                    degree[nei]--;

                    if (degree[nei] === 1) {
                        queue.push(nei);
                    }
                }
            }
        }

        return queue.slice(head);
    }
}