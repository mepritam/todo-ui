import { listApiClient } from '../../services/apiServices';

export const addTaskApi = async (data: any) => {
	return listApiClient.post("/api/v1/user/add-list", data);
}
