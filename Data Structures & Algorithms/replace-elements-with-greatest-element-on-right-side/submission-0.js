class Solution {
    /**
     * @param {number[]} arr
     * @return {number[]}
     */
    replaceElements(arr) {
        
        let max = arr[arr.length - 1]

        arr[arr.length - 1] = -1;

        for(let i = arr.length - 2; i >= 0; i--){
            const temp = arr[i] ;
            arr[i] = max;

            max = Math.max(temp, max)
        }

        return arr
    }
}
