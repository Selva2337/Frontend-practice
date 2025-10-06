let obj = document.getElementById("form").addEventListener("submit", function(event){
event.preventDefault();
let frm = document.getElementById("newform");
let inp = document.getElementById("The output");
let formDate = new FormData(event.target);
console.log("formDate" + formDate);
console.log("fromData" + fromData);
console.log(fromData.get("Firstname"));
console.log(                                                                                                                                                                            )
})