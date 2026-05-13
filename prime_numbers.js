function isPrime (n){
    let num = Math.sqrt(n);
    if(n==0||n==1||n<0){
        console.log("false");
        return 1;
    }
    for(let i=2;i<num;i++){
        if(n%i == 0){
            console.log("false");
            return 1;
        }
    }
   console.log("true");
}

isPrime(11);