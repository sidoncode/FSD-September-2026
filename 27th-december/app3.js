let promise = new Promise((resolve, reject)=>{
    
    reject("something went wrong")
})
promise.then((result)=>
{
    console.log(result)
}).catch((error) => {
    console.log(error)
});