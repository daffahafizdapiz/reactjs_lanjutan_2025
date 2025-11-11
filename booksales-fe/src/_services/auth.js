import { API } from "../_api/index";

export const login = async ({ email, password }) => {
  try {
    const { data } = await API.post(`/login`, { email, password })
    return data 
  } catch (error) {
    console.log(error);
    throw error
    
  }
}