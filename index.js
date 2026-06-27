schools_of_britian=['lambrook','harrow','winchester','eton'];
console.log(schools_of_britian[2]);
console.log(schools_of_britian.length);

console.log(schools_of_britian[schools_of_britian.length-4]);

//objects in js

let user={
    name:'charlotte elizabeth',
    email:'charlotte.elizabeth@gmail.com',
    hobbies:['rugby','football','swimming'],
    is_a_royal:true,
    address:{
        zipcode:23401,
        city:'windsor',
        street:'A32B'
    }
}
console.log(user);

console.log(`her email is:`,user.email);

let user2={
    name:'george alexander',
    email:'george.alexander@gmail.com',
    is_a_royal:true
}
console.log(user2);

console.log(`his name is:`,user2.name);

console.log(user.hobbies[1]);
console.log(user.address.street);


