import type { Appearance } from "../types";
import client from "./client";


export const getApearance= async () => {
  try {
    const response = await client.get("/appearances/detail");
    return response.data.data;
  } catch (error) {
    console.log(error);
  }
};
export const createOrUpdateAppearance = async (appreance: Appearance) => {
    console.log(appreance);

  try {
    const response = await client.put("/appearances/create", appreance);
    return response.data.data;
  } catch (error) {
    console.log(error);
  }
};
