import { connectDatabase } from "./config/database.js";
import "dotenv/config";
import app from "./app.js";

const PORT = 3000;

async function startServer() {

    try {

        await connectDatabase();

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {

        console.error("Failed to start application:", error);

        process.exitCode = 1;

    }

}

startServer();