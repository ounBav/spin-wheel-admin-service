import type { Configuration } from "../types";
import client from "./client";


export const getConfiguration = async () => {
  try {
    const response = await client.get("/config");
    return response.data.data;
  } catch (error) {
    console.log(error);
  }
};
export const createOrUpdateConfiguration = async (config: Configuration) => {
  try {
    const response = await client.post("/config/create", config);
    return response.data.data;
  } catch (error) {
    console.log(error);
  }
};
