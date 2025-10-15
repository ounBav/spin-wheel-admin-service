import { mockUsersResponse } from "../data/UserMock";
import client from "./client";

interface GetUsersParams {
  pageNumber?: number; // optional, defaults to 0
  pageSize?: number; // optional, defaults to 10
}

export const getUsers = async ({
  pageNumber = 0,
  pageSize = 10,
}: GetUsersParams = {}) => {
  try {
    const response = await client.get("/users", {
      params: { pageNumber, pageSize },
    });
    return response.data.data;
  } catch (error) {
    console.error("Failed to fetch users, using mock data", error);
    return mockUsersResponse.data; // fallback mock
  }
};

export interface CreateUserDto {
  username: string;
  name: string;
  email: string;
  password: string;
  roleId: number;
  status: string;
}
export interface UpdateUserDto {
  username: string;
  name: string;
  email: string;
  roleId: number;
  status: string;
}

export const createUser = async (user: CreateUserDto) => {
  try {
    const res = await client.post("/users/create", user);
    return res.data.data;
  } catch (error) {
    console.log(error);
  }
};

export const updateUser = async (id: Number, user: UpdateUserDto) => {
  try {
    const res = await client.put(`/users/edit/${id}`, user);
    return res.data.data();
  } catch (error) {
      console.log(error);
  }
}
export const getUserById = async (id: Number) => {
    try {
    const res = await client.get(`/users/detail/${id}`);
    return res.data.data;
  } catch (error) {
      console.log(error);
  }
}
