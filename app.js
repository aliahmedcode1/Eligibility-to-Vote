var age = +prompt ("Enter your age");
var citizenship = prompt ("Enater your citizenship status");

if (age >= 18 && citizenship == "Pakistani") {
    console.log('Eligible for vote');
    
}else if (age < 18) {
    console.log('Not eligible for vote due to age');

}else if (age > 18 && citizenship == 'Non-Pakistani') {
    console.log('Not eligible for vote due to citizenship');
}