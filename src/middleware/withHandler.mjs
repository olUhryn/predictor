const headers = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "Content-Type,X-Amz-Date,Authorization,X-Api-Key,X-Amz-Security-Token",
  "Access-Control-Allow-Methods": "GET,POST,PUT,DELETE,OPTIONS",
  "Content-Type": "application/json",
};

const withHandler = async (lambda) => {
  try {
    let response = await lambda();
    const { body, statusCode } = response;
    
    return {
      statusCode: statusCode || 200,
      headers,
      body: JSON.stringify(body),
    };
  } catch (error) {
    const statusCode = error.statusCode || 500;

    console.error("Lambda Execution Failed:", error);

    return {
      statusCode: statusCode,
      headers,
      body: JSON.stringify({
        error: statusCode === 500 ? "Internal Server Error" : error.message,
      }),
    };
  }
};

export default withHandler;
