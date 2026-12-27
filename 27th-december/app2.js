let myPromises = new Promise((resolve,reject)=> {
    let sucess = true;

        // resolve -> true case
        // reject -> false case
        
    if(sucess){
        resolve("Operation successfull");
    }else{
        reject("operation failed");
    }

} );
console.log(myPromises)