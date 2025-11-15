// Normal function: normal function ka syntax lamba hota h isme function keyword likhne padte h
// normal function me (this) dynamic hota h jiska function chal rha h this usi ko refer krta h 
// this = that objects;

// let users = {
//     name : "Annu Gour",
//     age : 23,
//     course : "Python",
//     show : function () {
//         console.log(this.name,  this.age, this.course);
//         return {
//         name : this.name, 
//         age : this.age, 
//         course : this.course
//         };
//     }

// };
// users.show();
// document.getElementById('pera').innerHTML =
// "Show Name is = " + users.name + "<br>" +
// "Show Age is = " + users.age + "<br>" +
// "Show Course is = " + users.course ;



// practice
let Employees = {
    emp_name : "Sonu Gour",
    emp_age : 25,
    emp_contact : 1236579865,

    show : function() {
        console.log(this.emp_name, this.emp_age, this.emp_contact);
        return{
            emp_name : this.emp_name,
            emp_age : this.emp_age,
            emp_contact : this.emp_contact
        };
    }

};
Employees.show();
document.getElementById('pera').innerHTML =
"Show name is = " + Employees.emp_name + "<br>" +  
"Show Age is = " + Employees.emp_age + "<br>" +  
"Show Contact is = " + Employees.emp_contact;  