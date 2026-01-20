import { userApiClient } from "../../services/apiServices";

// validate user for login
const validateUser = async (email: string) => {
  const response = await userApiClient.get(`/users/${email}`);
  return response.data;
};

export {
  validateUser
};