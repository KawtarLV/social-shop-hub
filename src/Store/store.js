import { configureStore } from '@reduxjs/toolkit'
// import PostReducer from '../reducers/PostReducer'
// import UserReducer from '../reducers/Ex_Reducer'
// import FooterReducer from '../reducers/Footer_Reducer'
import LoginReducer from '../reducers/login_reducer'
// import ProduitsReducer from '../reducers/produits'
// import  ListeReducer  from "../reducers/ListProduit";
// import  MyReducer  from "../EX/Rducers/reducer";

//store contient la State Globale de l'application
export const store = configureStore({
  reducer: {

    login:LoginReducer,
  

  },
})