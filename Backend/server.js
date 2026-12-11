require("dotenv").config();

const app = require("./src/app");
const connectToDB = require("./src/config/database");

/*
 * NOTE:
 * Earlier, Gemini report generation was tested directly
 * from server.js using temporary sample data.
 *
 * The standalone testing logic has been moved to:
 * src/services/test-ai.js
 *
 * This separation keeps server.js responsible for
 * database connection and Express server startup.
 *
 * In the actual application, AI report generation
 * will be triggered through an API route and handled
 * by the corresponding AI controller.
 */

const PORT = process.env.PORT || 3000;



async function startServer() {
    try {
        await connectToDB();

        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });

    } catch (err) {
        console.error("Failed to start server:", err.message);
        process.exit(1);
    }
}

startServer();