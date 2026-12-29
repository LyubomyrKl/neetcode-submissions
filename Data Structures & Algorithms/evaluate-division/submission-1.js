class Solution {
    /**
     * @param {string[][]} equations
     * @param {number[]} values
     * @param {string[][]} queries
     * @return {number[]}
     */
    calcEquation(equations, values, queries) {
        const graph = new Map();
        for(let i = 0; i < equations.length; i++){
            const [a, b] = equations[i];
            const w = values[i];

            if(!graph.has(a)) graph.set(a, []);
            if(!graph.has(b)) graph.set(b, []);
        
            graph.get(a).push([b, w]);
            graph.get(b).push([a, 1/w]);
        }   

        
        const dfs = (curr, target, visited) => {
            if(curr === target) return 1;

            visited.add(curr);

           for(const [next, w] of graph.get(curr)){
                if(visited.has(next)) continue;

                const rest = dfs(next, target, visited);

                if(rest !== -1) return w * rest;
            } 

            return -1;
        }

        const res = []

        for(let [start, end] of queries){
            if(!graph.has(start) || !graph.has(end)){
                res.push(-1);
                continue;
            };

            res.push(dfs(start, end, new Set()))
        }

        return res
    }
}