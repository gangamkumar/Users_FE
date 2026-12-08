import AxiosConfig from "./AxiosConfig";
import { BaseURL } from "./BaseURL";

export const getAllUsers = async () => {
    return await AxiosConfig("get",`${BaseURL}`,"" );
};

export const addUser = async(reqBody) => {
    return await AxiosConfig("post",`${BaseURL}`,reqBody) 
};

export const updateUser = async(id,reqBody) => {
    return await AxiosConfig("put",`${BaseURL}/${id}`,reqBody) 
};

export const deleteUser = async(id) => {
    return await AxiosConfig("delete",`${BaseURL}/${id}`,"") 
};