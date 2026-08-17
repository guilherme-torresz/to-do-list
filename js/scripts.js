let count=0;
let input=document.getElementById("taskInput");
let btnAdd=document.getElementById("btnAdd");
let Main=document.getElementById("areaList");

function addTarefa(){
    //pegar valor digitado em input
    let valInput=input.value;

    //se não for vazio, nulo nem indefinido

    if ((valInput !=="") && (valInput !==null) && (valInput !== undefined))
    {
        ++count;
        let newItem=` <div id=${count}  class="item">
                <div class="item-icon">
                        <button onclick="itemSelect(${count})" class="item-done" type="button">
                        <i id="icon_${count}" class="fa-solid fa-check"></i>
                        </button>
                </div>
                <div class="item-name">
                    ${valInput}
                </div>
                <div class="item-button">
                    <button onclick="deleteItem(${count})" class="delete" type="button">
                        <i class="fa-solid fa-trash"></i>
                    </button>
                    <button onclick="itemEdit(${count})" class="edit" type="button">
                        <i class="fa-solid fa-pen"></i>
                    </button>
    
                </div>

                </div>`;
        //adiciona novo item
        Main.innerHTML += newItem;

        //zera os campos
        input.value="";
        input.focus();

    }
}

function deleteItem(count)
{
    //função deletar
    var task = document.getElementById(count);
    task.remove();
}


input.addEventListener("keyup",function(event)
    {
    if(event.key==="Enter")
        {
        event.preventDefault();
        btnAdd.click(); 
        }
    });

function itemSelect(count){
    //marcar tarefa concluída
    var item = document.getElementById(count);
    item.classList.toggle("item-completed");    
 
}

function itemEdit(count){
    //editar item
    var task = document.getElementById(count);
    var name = task.querySelector(".item-name");

    let new_text = prompt("Editar tarefa: ",name.textContent.trim());

    if ((new_text !== null) && (new_text.trim() !==""))
    {
        name.textContent = new_text;
    }
}