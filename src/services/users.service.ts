import {getAll} from "../repositories/users.repository.js";

export async function findAllUsers() {
	const users = await getAll();
	return users;
}