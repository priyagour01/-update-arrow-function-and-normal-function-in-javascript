// Arrow functon: arrow function ka syntax chhota or clean hota h 
// arrow function ka apna khud ka (this) nhi hota h wo bahar ke scope se this ka use karta h 

let user = {
    name : "Priya Gour",
    show: function() {
        console.log(this.name);     
        return this.name;
    }
};
user.show();
document.getElementById('demo').innerHTML = 
"Show Name is = " + user.show();

let Employee = {
    name : "Chikuu Gour",
    show : function() {
        console.log(this.name);
        return this.name;
    }
     
};
Employee.show();
document.getElementById('demo').innerHTML =
"Show Name is= " + Employee.show();


// PRACTICE
let Helper = {
    name : "Ayush Gour",
    show : function() {
        console.log(this.name);
        return this.name
    }
};
Helper.show();
document.getElementById('demo').innerHTML =
"Show name is =" + Helper.show();


