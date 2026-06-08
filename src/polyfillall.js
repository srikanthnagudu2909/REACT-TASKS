Promise.myall=function(promises){
    return new Promise((resolve,reject)=>{
        let res=[]
        let count=0
        if(promises.length===0){
            resolve(res)
        }
        for(let i=0;i<promises.length;i++){
            Promise.resolve(promises[i]).then((data)=>{
                res[i]=data
                count++
                if(promises.length===count){
                    resolve(res)
                }
            }).catch((err)=>{
                reject(err)
            })
        }
    })
}
let p1=Promise.resolve(10)
let p2=Promise.reject(20)
let p3=Promise.resolve(30)
Promise.myall([p1,p2,p3]).then((data)=>{
    console.log(data)
}).catch((err)=>{
    console.log("error")
})