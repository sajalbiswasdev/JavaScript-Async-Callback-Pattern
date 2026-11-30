//JS Async Callback Pattern

const paymentSuccess = true
const marks = 80;
function enroll(callback) {
    console.log('course enrollment is in progress.');
    
    setTimeout(function() {
        if(paymentSuccess) {
            callback();
        } else {
            console.log('Payment failed');
        }
    }, 2000);
}

function progress(callback) {
    console.log('course on progress...');
    setTimeout(function() {
        if(marks >=80) {
            callback();
        }else{
            console.log('You could not get enough marks to get the certificate');
        }
    },3000);
}

function getCertificate() {
    console.log('preparing your certificate !');
    setTimeout(function() {
        console.log("congrats ! You got the certificate");
    },100)
}


enroll (function () {
    progress(getCertificate);
});
