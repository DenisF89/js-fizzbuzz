    //stampo i numeri da 1 a 100
for (let i=1;i<=100;i++)
{
    let r=i;
    //Se un numero è multiplo di 3 e 5 scrivo "FizzBuzz" 
    if(r%3==0 && r%5==0){
        r="FizzBuzz";
    }
    //a solo i multipli di 3 invece del numero stampo "Fizz"
    else if(r%3==0){
        r="Fizz"
    }
    //a solo i multipli di 5 invece del numero stampo "Buzz"
    else if(i%5==0){
        r="Buzz";
    }
    console.log(r);
}