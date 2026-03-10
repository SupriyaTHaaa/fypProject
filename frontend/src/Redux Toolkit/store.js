import {
    configureStore,
    combineReducers
} from "@reduxjs/toolkit";

import {useDispatch, useSelector} from "react-redux";
import authReducer from "./features/Auth/AuthSlice";
import userReducer from "./features/customer/userSlice";

const rootReducer=combineReducers({
      auth:authReducer,
      user:userReducer
})

const store = configureStore({
    reducer:rootReducer,
})
 

export const useAppDispatch = () => useDispatch();
export const useAppSelector = useSelector;

export default store;