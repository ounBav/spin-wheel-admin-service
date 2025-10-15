import { mockUsersResponse } from "../data/UserMock";
import client from "./client";

interface GetUsersParams {
  pageNumber?: number; // optional, defaults to 0
  pageSize?: number; // optional, defaults to 10
}

export const getPrizes = async ({
  pageNumber = 0,
  pageSize = 10,
}: GetUsersParams = {}) => {
  try {
    const response = await client.get("/prizes", {
      params: { pageNumber, pageSize },
    });
    return response.data.data;
  } catch (error) {
    console.error("Failed to fetch users, using mock data", error);
    return mockUsersResponse.data; // fallback mock
  }
};

export interface CreatePrizeDto {
  name: String,
  imageUrl: String,
  percentage: Number
}
export interface UpdatePrizeDto {
  name: String,
  imageUrl: String,
  percentage: Number
}

export const createPrize = async (user: CreatePrizeDto) => {
  try {
    const res = await client.post("/prizes/create", user);
    return res.data.data;
  } catch (error) {
    console.log(error);
  }
};

export const updatePrize = async (id: Number, user: UpdatePrizeDto) => {
  try {
    const res = await client.put(`/prizes/edit/${id}`, user);
    return res.data.data();
  } catch (error) {
      console.log(error);
  }
}
export const getPrizeById = async (id: Number) => {
    try {
    const res = await client.get(`/prizes/detail/${id}`);
    return res.data.data;
  } catch (error) {
      console.log(error);
  }
}
