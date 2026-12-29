class Solution {
    /**
     * @param {number[][]} matrix
     * @return {number}
     */
    minFallingPathSum(matrix) {
        let sum = new Array(matrix[0].length).fill(0);

        for(let i = matrix.length - 1; i >= 0; i--){
            const newSum = new Array(sum.length).fill(0)

            console.log(sum)
            for(let j = matrix[0].length - 1; j >=0 ; j--){
                newSum[j] = matrix[i][j] + Math.min(sum[j + 1] || +Infinity, sum[j - 1] || +Infinity, sum[j])
            }
            sum = newSum;
        }

        return Math.min(...sum)
    }
}
