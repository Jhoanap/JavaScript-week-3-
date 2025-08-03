function info(name, ssn) {
    const pii = {
        name: name,
        ssn: ssn
    };
    return{
        getName: function () {
            return pii.name;
        },
        getSSN: function(){
            return pii.ssn;
        }
    };
}
const patient2 = info("John", "123-45-6789");

console.log(patient2.name);
console.log(patient2.ssn);
console.log(patient2.getName());
console.log(patient2.getSSN());
