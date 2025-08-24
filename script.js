let myList = [];

function addToList(){

let inputval = document.getElementById('toDoInput').value;
myList.push(inputval);

console.log(myList);

// [inputval]---squire brackets 
[inputval].forEach(e => {

    document.getElementById("printedList").innerHTML += "<li>" + e + "</li>"

});
}


function deleteFromList(){

    myList.pop();
    let remover= document.getElementById("printedList");
    
    remover.removeChild(remover.lastChild);
    console.log(myList);
    }