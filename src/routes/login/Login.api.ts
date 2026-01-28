import { userApiClient } from "../../services/apiServices";

// validate user for login
const validateUser = async (email: string) => {
  const response = await userApiClient.get(`/auth/${email}`);
  return response.data;
};

export {
  validateUser
};