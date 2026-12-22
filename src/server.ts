import app from './app.js';
import { connectDatabase } from './config/database.js';
import { env } from './config/env.js';
import {getAll} from './repositories/users.repository.js'

async function startServer() {
  await connectDatabase();

  app.listen(env.PORT, async() => {
    console.log(`Server is running on port ${env.PORT}`);

	const users = await getAll();
	
  });
}

startServer();