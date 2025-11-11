//steps to make store: phle configure store leke ana h
//kyunki redux toolkit me configure store function hota h jo store banata h
//phir usme reducer pass karna hota h
//reducers wo functions hote h jo state ko modify karte h
//phir store ko app me provide karna hota h using provider component from react-redux
//provider component ko root component me wrap karna hota h aur store ko as a prop dena hota h
import { configureStore } from '@reduxjs/toolkit'
import todoReducer from '../features/todo/todoSlice'
export const store = configureStore({
    reducer: todoReducer
})