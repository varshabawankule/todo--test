let cl = console.log;

const formTodo = document.getElementById('formTodo')
const todoSkill = document.getElementById('todoSkill')
const todoContainer = document.getElementById('todoContainer')
const updateTodo = document.getElementById('updateTodo')
const addTodo = document.getElementById('addTodo')

let todoArr =[
    {
        todoItem:'HTML',
        id:'123'

    },
    {
        todoItem:'CSS',
        id: '124'
    }

]
let Get_Id;
const onEdit =(ele)=>{
    Get_Id = ele.closest('li').id
    cl(Get_Id)
    
    let Get_Obj = todoArr.find(f=>f.id==Get_Id)
    cl(Get_Obj)
    todoSkill.value = Get_Obj.todoItem

    updateTodo.classList.remove('d-none')
    addTodo.classList.add('d-none')
}

const onRemove =(ele)=>{
    let conformation = confirm('Are you sure, you want to remove!!!')
    if(conformation){
        let remove_Id = ele.closest('li').id
        cl(remove_Id)
        let remove_Index = todoArr.findIndex(f=>f.id==remove_Id)
        todoArr.splice(remove_Index, 1)
        ele.closest('li').remove()
    }
}

let templating =(arr)=>{
    let result =`<ul class="list-group">`
    for(let i=0; i<todoArr.length; i++){
        result += `
        <li id=${arr[i].id} class="list-group-item d-flex justify-content-between">
        <strong>${arr[i].todoItem}</strong>
        <div>
        <button onclick = 'onEdit(this)' class="btn btn-outline-primary btn-sm onedit">Edit</button>
        <button onclick = 'onRemove(this)' class="btn btn-outline-danger btn-sm onremove">Remove</button>
        </div>
        </li>
        `
    }
    
    result += `</ul>`
    todoContainer.innerHTML = result;
}

templating(todoArr)

uuid = () => {
    return (
        String('xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx')
    ).replace(/[xy]/g, (character) => {
        const random = (Math.random() * 16) | 0;
        const value = character === "x" ? random : (random & 0x3) | 0x8;
        return value.toString(16);
});
}

const onAddTodo =(eve)=>{
    eve.preventDefault();
    let obj = {
        todoItem: todoSkill.value,
        id:uuid()
    }
    cl(obj)
    formTodo.reset()
    todoArr.push(obj)
    templating(todoArr)

}



const onUpdateTodo =(eve)=>{
    let update_Id = Get_Id;
    let update_Obj = {
        todoItem: todoSkill.value,
        id:update_Id
    }
    cl(update_Obj)
    formTodo.reset()
    let getIndex = todoArr.findIndex(f=>f.id=update_Id)
    cl(getIndex)

    todoArr[getIndex] = update_Obj

    let li = document.querySelector(`[id^='${update_Id}'] strong`)
    li.innerHTML = update_Obj.todoItem


    updateTodo.classList.add('d-none')
    addTodo.classList.remove('d-none')

}


formTodo.addEventListener('submit', onAddTodo)

updateTodo.addEventListener('click', onUpdateTodo)







