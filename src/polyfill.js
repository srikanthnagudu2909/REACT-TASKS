//polyfill with includes now the old browsers supports includes
Array.prototype.includes=function(value){
 let arr=[1,2,3]
 for(let i=0;i<arr.length;i++){
    if(arr[i]===value){
        return true
    }
 }
 return false
} 
console.log(Array.prototype.includes(1))
//polyfill with map
// Array.prototype.map=function(callback){
//     let result=[]
//     for(let i=0;i<this.length;i++){
//         result.push(callback(this[i],i,this))
//     }
//     return result
// }
//polyfill with filter
// Array.prototype.filter=function(callback){
//     let result=[]
//     for(let i=0;i<this.length;i++){
//         if(callback(this[i],i,this)){
//             result.push(this[i],i,this)
//         }
//     }
//     return result
// }
//polyfill with reduce
// Array.prototype.reduce=function(callback,start){
//     let acc=start
//     for(let i=0;i<this.length;i++){
//       acc=callback(this[i],i,this)
//     }
//     return acc
// }
