require("dotenv").config();

const app = require("./src/app");
const connectToDB = require("./src/config/database");
// const invokeGeminiAi = require("./src/services/ai.service")
const { resume, selfDescription, jobDescription} = require("./src/services/temp")
const generateInterviewReport = require("./src/services/ai.service")

const PORT = process.env.PORT || 3000;

generateInterviewReport({ resume, selfDescription, jobDescription })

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