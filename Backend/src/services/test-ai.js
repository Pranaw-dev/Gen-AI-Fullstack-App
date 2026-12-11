require("dotenv").config();

const generateInterviewReport =
  require("./ai.service");

const {
  resume,
  selfDescription,
  jobDescription
} = require("./temp");

async function testAI() {
  try {
    const report = await generateInterviewReport({
      resume,
      selfDescription,
      jobDescription
    });

    console.log("AI report generated successfully!");
    console.log(JSON.stringify(report, null, 2));

  } catch (error) {
    console.error("AI test failed:", error.message);
  }
}

testAI();

// You can run this separately using:
// node src/services/test-ai.js