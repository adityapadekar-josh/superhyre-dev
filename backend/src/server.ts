import { app } from "./app";
import { connectDB } from "./config/db.config";
import { envConfig } from "./config/env.config";
import { CustomAPIError } from "./errors";

/*******************************************************************************
 * Start Server
 ******************************************************************************/
const startServer = async () => {
  try {
    await connectDB(envConfig.databaseURL);

    app.listen(
      envConfig.port,
      () => console.log(`Server is listening on port : ${envConfig.port}`), // eslint-disable-line
    );
  } catch (error) {
    if (error instanceof CustomAPIError) {
      console.log(error.message); // eslint-disable-line
    } else {
      console.log(error); // eslint-disable-line
    }
    process.exit(1);
  }
};

startServer();
