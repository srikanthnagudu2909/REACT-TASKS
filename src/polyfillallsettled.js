Promise.allSettled=function(promises){
    return new Promise((resolve,reject)=>{
        let res=[]
        let count=0
        for(let i=0;i<promises.length;i++){
            Promise.resolve(promises[i]).then((data)=>{
                res[i]={
                    value:data,
                    status:"fulfilled"
                }
            }).catch((err)=>{
                res[i]={
                    reason:err,
                    status:"reject"
                }
            }).finally(()=>{
                count++
                if(promises.length===count){
                    resolve(res)
                }
            })
        }
    })
}
let p1=Promise.resolve(10)
let p2=Promise.reject(20)
Promise.allSettled([p1,p2]).then((data)=>{
    console.log(data)
}).catch((err)=>{
    console.log(err)
})