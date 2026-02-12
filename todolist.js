var task=document.getElementById("task")
var add=document.getElementById("add")

function addtask(){
var row=document.createElement("tr")
var td1=document.createElement("td")
td1.textContent=task.value 
if(td1.textContent!==""){
var td2=document.createElement("td")
var btn=document.createElement("button")
var td3=document.createElement("button")
td3.innerText="Done!"
btn.innerText="Delete"
}

btn.onclick=function(){
    row.remove()
}
td2.append(btn)

row.appendChild(td1)
row.appendChild(td2)
row.appendChild(td3)
add.appendChild(row);
task.value = "";
td3.onclick=function()
{
    alert("You Complete your Task, Well Done!!!");
    td3.textContent="It's Completed"
    td3.style.backgroundColor = "blue";
}
if(td3.textContent=="It's Completed")
{
    var tr=document.createElement("button")
    tr.innerText="Weellll"
    document.body.appendChild(tr);   
}

}