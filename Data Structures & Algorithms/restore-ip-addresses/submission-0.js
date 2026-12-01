class Solution {
    /**
     * @param {string} s
     * @return {string[]}
     */
    restoreIpAddresses(s) {
        const res = [];
        if (s.length > 12) return res;

        const backtrack = (i, dots, curIP) => {
            if (dots === 4 && i === s.length) {
                res.push(curIP.slice(0, -1));
                return;
            }
            if (dots > 4) return;

            for (let j = i; j < Math.min(i + 3, s.length); j++) {
                if (i !== j && s[i] === '0') continue;
                if (parseInt(s.slice(i, j + 1)) < 256) {
                    backtrack(j + 1, dots + 1, curIP + s.slice(i, j + 1) + '.');
                }
            }
        };

        backtrack(0, 0, '');
        return res;
    }
}