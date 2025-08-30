// Get Todo
export function getTodo(array, id) {
    const result = array.find((todo) => todo.id === id);
    return result;
}


// Add Todo
export function addTodo(array, newTodo) {
    const result = [...array, newTodo];
    return result;
}


// Delete Todo
export function deleteTodo(array, id) {
    const result = array.filter((todo) => todo.id !== id);
    return result;

}


// Updaten Todo
export function updateTodo(array, id, updateTodo) { 
    const result =array.map((todo) => {
        if(todo.id===id){
            return updateTodo;
        }else{
            return todo;
        }
    })


    return result;
}