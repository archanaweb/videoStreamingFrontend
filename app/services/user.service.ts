import api from "./api";

type FormData = {
    username: string
    email: string
    fullName: string
    password: string
    avatar: File | null
}
type UserData = {
    userData: FormData[]
}


export const createUser = async ({userData}: UserData) => {
  const response = await api.post("/user/register", userData);
  return response.data;
};