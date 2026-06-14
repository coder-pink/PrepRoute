import { api } from "./api";

export const getTests = async () => {
  const response =
    await api.get("/tests");

  return response.data;
};

export const getTestById = async (
  id: string
) => {
  const response =
    await api.get(`/tests/${id}`);

  return response.data;
};


export const createTest = async (
  payload: any
) => {
  const response = await api.post(
    "/tests",
    payload
  );

  return response.data;
};


export const publishTest = async (
  id: string
) => {
  const response =
    await api.put(
      `/tests/${id}`,
      {
        status: "live",
      }
    );

  return response.data;
};

export const updateTest =
  async (
    id: string,
    data: any
  ) => {
    const response =
      await api.put(
        `/tests/${id}`,
        data
      );

    return response.data;
  };


  export const deleteTest = async (
  id: string
) => {
  const response =
    await api.delete(`/tests/${id}`);

  return response.data;
};