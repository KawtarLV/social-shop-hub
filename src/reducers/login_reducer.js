import { createSlice } from '@reduxjs/toolkit'

const initialState = {
    isConnected : false ,
    User:[
        {email : 'user@gmail.com',  password : '123', name:'user0'}
        ,{email : 'user1@gmail.com',  password : '1234', name:'user1'} ], 
        newUser :[],
    name:"User_name"
    }
export const LoginReducer = createSlice({
    name: 'login',
    initialState,
    reducers: {
      login : (state , action) => {
        for(let i in initialState.User){
            if ((state.User[i].password == action.payload.password) && (state.User[i].email== action.payload.email)) {
                state.name = state.User[i].name ;
                state.isConnected = true;  
                         
            } else {
                state.isConnected = false;
            }
            console.log(state.User[0].name)
            console.log(state.isConnected)
            return state;
            
        }
 
      },
      logout : (state) => {
        state.isConnected = false ;
      },
      register :(state,action)=>{
        state.User+=action.payload;
        console.log(action.payload)
      }

    },
})

export const { login } = LoginReducer.actions

export default LoginReducer.reducer