import { listApiClient } from '../../services/apiServices';

const fetchTask = async (page: Number, pageSize: Number, taskStatus: String = '') => {
	const tasks = await listApiClient.get(`api/v1/user/list-all?page=${page}&limit=${pageSize}&taskStatus=${taskStatus}`);
	return tasks?.data || {};
}

export { fetchTask }