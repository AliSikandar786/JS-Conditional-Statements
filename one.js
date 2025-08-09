// create object
let emp={
    'eid':101,
    'ename':'Rahul',
    'esal':45000.45
}
// read 
console.log(emp) // { eid: 101, ename: 'Rahul Gandhi', esal: 45000.45 }
//how to read object properties
console.log(emp.eid) // 101
console.log(emp.ename) //Rahul Gandhi
console.log(emp.esal) // 45000.45
console.log(emp.loc) // undefined
//update
emp.ename='Rahul Gandhi' 
console.log(emp) // Rahul Gandhi
emp.email="rg@gmail.com" 
console.log(emp) // rg@gmail.com
//delete
delete emp.esal
console.log(emp) // { eid: 101, ename: 'Rahul Gandhi', email: 'rg@gmail.com' }
