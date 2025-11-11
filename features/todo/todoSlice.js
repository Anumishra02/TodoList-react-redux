import {createSlice,nanoid} from '@reduxjs/toolkit'
//nanoid is used to generate unique ids


//store staring me kaisa dikhega uske liye initial state banana h
const initialState={
    todos:[{id:1,text:"helloworld"}]
}
//A slice is not just a bigger version of a reducer —
//it’s a container that includes:
//The reducer(s),
//The initial state,
//And automatically generated actions.


//jo properties hm de rhe jaise =name etc ,wo redux toolkit me h  or whi property k naam h 
//baki uske andr jo string h wo kuch bhi ho skti h like todo here

//reducer me ati h properties or fun like property is addTodo
//hum usme function daal skete h like addTodo:()=>{} ya phir bahar function likh k usme reference dallskte h call nhi krna reference dalna

export const todoSlice=createSlice({
    name:'todos',
    initialState, 
    reducers:{
        //addTodo me humesha 2 cheezen milengi state and action
//state : abhi us state me kya kya values h un sbka access degi
//action: remove me kuch pass kre k liye like id wo action se milti h 
        addTodo:(state, action)=>{
            const todo={
               //id unique honi chahiye
                id:nanoid(),
                text:action.payload
            }
            state.todos.push(todo)
        },
        removeTodo:(state,action)=>{
            state.todos=state.todos.filter((todo)=>todo.id!==action.payload)
        },
    }
     
            
})

export const {addTodo,removeTodo}=todoSlice.actions

export default todoSlice.reducer