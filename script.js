function beforesubmit(){
    let outputdate = document.querySelector(".outputdate");
    let inputdate = document.querySelector(".inputdate");

    console.log("inputdate", inputdate.value); // string  --> date() |en_US // system.debug(UserInfo.getLocale());

 

  const formattedDate = new Date(inputdate.value).toLocaleDateString('en-IN');

console.log(formattedDate);
// Example Output: "01/22/2026"

const today = new Date(inputdate.value);
const yyyy = today.getFullYear();
let mm = today.getMonth() + 1; // Month is 0-based
let dd = today.getDate();

if (dd < 10) dd = '0' + dd;
if (mm < 10) mm = '0' + mm;

const formattedToday = mm + '/' + dd + '/' + yyyy;
console.log("formattedToday", formattedToday)

    outputdate.value = formattedToday;
    console.log("outputdate", outputdate.value);


}