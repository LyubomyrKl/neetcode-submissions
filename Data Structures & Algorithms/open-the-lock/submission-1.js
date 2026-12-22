class Solution {
    /**
     * @param {string[]} deadends
     * @param {string} target
     * @return {number}
     */
    openLock(deadends, target) {
         const visited = new Set(deadends);
        if(visited.has('0000')) return -1;
        if(target === '0000') return 0;
        

        let queue = ["0000"];
        visited.add('0000');

        let moves = 0;

        while(queue.length){
            moves++;
            const nextQueue = [];

            for(const code of queue){
                for(let w = 0; w < 4; w++){
                    const d = Number(code[w]);

                    for (const nd of [(d + 1) % 10, (d + 9) % 10]){
                        const nb = code.slice(0, w) + nd + code.slice(w + 1);
                        if(visited.has(nb)) continue;
                        if(nb === target) return moves;

                        visited.add(nb);
                        nextQueue.push(nb)
                    }
                }
            }

            queue = nextQueue
        }

        return -1;``
    }
}
