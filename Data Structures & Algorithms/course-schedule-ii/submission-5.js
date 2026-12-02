class Solution {
    /**
     * @param {number} numCourses
     * @param {number[][]} prerequisites
     * @return {number[]}
     */
    findOrder(numCourses, prerequisites) {
       const prereqsLeft = new Array(numCourses).fill(0);         
        const unlocks = Array.from({ length: numCourses }, () => []);

        for(let [course, pre] of prerequisites){
            unlocks[pre].push(course);
            prereqsLeft[course]++;
        }


        const finishedCourses = [];

        for(let i = 0; i < prereqsLeft.length; i++){
            if(prereqsLeft[i] === 0){
                finishedCourses.push(i);
            }
        }



        let head = 0;

        while(head < finishedCourses.length){
            const item = finishedCourses[head++]
    
            const unlockedCourses = unlocks[item];
    
            for(let course of unlockedCourses){
                prereqsLeft[course]--;

                if(prereqsLeft[course] === 0){
                    finishedCourses.push(course);
                }
            }
        }

        return finishedCourses.length === numCourses ? finishedCourses : [];
    }
}