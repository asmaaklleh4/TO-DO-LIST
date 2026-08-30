const inputBox = document.getElementById("input-box");
const listcontainer = document.getElementById("list-container");


 const liClasses = `relative pl-[45px] pr-[50px] py-[12px] list-none text-[17px] select-none cursor-pointer
               before:content-[''] before:absolute before:w-[28px] before:h-[28px] before:rounded-full 
               before:border-2 before:border-gray-300 before:top-[10px] before:left-[8px]
               before:flex before:items-center before:justify-center before:text-white before:text-sm before:font-bold
               [&.checked]:text-[#555] [&.checked]:line-through 
               [&.checked]:before:bg-[#ff5945] [&.checked]:before:border-[#ff5945] [&.checked]:before:content-['\\2713']`

function addTask(){
    if(inputBox.value ===''){
        alert("you must write somthing!");
    }
    else{
        let li = document.createElement("li");
        li.innerHTML = inputBox.value;
        listcontainer.appendChild(li); 
        li.className = liClasses;
        let span = document.createElement("span");
        span.innerHTML = "\u00d7";
        li.appendChild(span);
    }
    inputBox.value = "";
    saveData();
}

listcontainer.addEventListener("click",function(e){
    if(e.target.tagName === "LI"){
        e.target.classList.toggle("checked");
        saveData();

    }
    else if(e.target.tagName === "SPAN"){
        e.target.parentElement.remove();
        saveData();

    }
}, false);

function saveData(){
    localStorage.setItem("data", listcontainer.innerHTML);
}
function showTask(){
    listcontainer.innerHTML = localStorage.getItem("data");
}
showTask();
 