class Solution {
    /**
     * @param {string} customers
     * @return {number}
     */
    bestClosingTime(customers) {
        const n = customers.length;

        let xCnt = 0;
        const prefixN = new Array(n + 1).fill(0);

        for (let i = 0; i < n; i++) {
            prefixN[i] = xCnt
            if (customers[i] === 'N') {
                xCnt++
            }
        }

        prefixN[n] = xCnt;

        let yCnt = 0
        const suffixY = new Array(n + 1).fill(0);
        for (let i = n - 1; i >= 0; i--) {
            if (customers[i] === 'Y') {
                yCnt++
            }
            suffixY[i] = yCnt
        }

        let res = n,
        minPenalty = n;
        for (let i = 0; i <= n; i++) {
            const penalty = prefixN[i] + suffixY[i];
            if (penalty < minPenalty) {
                minPenalty = penalty;
                res = i;
            }
        }

        return res;
    }
}
