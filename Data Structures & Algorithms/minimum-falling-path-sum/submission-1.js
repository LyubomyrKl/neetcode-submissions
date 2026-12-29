class Solution {
    /**
     * @param {number[][]} matrix
     * @return {number}
     */

    // O(n * m) / O(m) - because this algo works for any type of matrix
    minFallingPathSum(matrix) {
        let sum = new Array(matrix[0].length).fill(0);

        for(let i = matrix.length - 1; i >= 0; i--){
            const newSum = new Array(sum.length).fill(0)

            for(let j = matrix[0].length - 1; j >=0 ; j--){
                newSum[j] = matrix[i][j] + Math.min(sum[j + 1] || +Infinity, sum[j - 1] || +Infinity, sum[j])
            }
            sum = newSum;
        }

        return Math.min(...sum)
    }
}
