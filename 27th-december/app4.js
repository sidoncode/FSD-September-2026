function getStudent(){
    return new Promise((resolve) => {
        setTimeout( () =>{
            resolve("Student data received")
        },2000)
    })
}

async function displayStudent(){
    console.log("Fetching student data")
    let result = await getStudent();
    console.log(result)
}
displayStudent()