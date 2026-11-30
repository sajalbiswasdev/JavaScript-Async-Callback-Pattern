const status = true;
console.log('task 1');

// Promise definition

const promise = new Promise(function(resolve, reject) {
    setTimeout(function(){
        if(status) {
            resolve ('Task 2');
        } else {
            reject('failed');
        }
    }, 2000);
});

//promise call 

promise
    .then(function(value){
        console.log(value);
    })
    .catch(function(err){
        console.log(err)
    })

