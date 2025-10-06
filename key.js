let obj1 = {
    name:"Selva",
    proff:"Doctor"
}
for (key in obj){
    if(key == "n"){
        console.log("if got printed");
    }
    else if(key == "name") {
        console.log("else if printed");
    } else {
        console.log.apply("got none");
    }
    console.log(key);
    console.log.apply(obj[1].key);

}