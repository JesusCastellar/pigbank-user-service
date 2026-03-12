const { DynamoDBClient } = require("@aws-sdk/client-dynamodb");
const { DynamoDBClient } = require("@aws-sdk/client-dynamodb");
const { DynamoDBDocumentClient, GetCommand } = require("@aws-sdk/lib-dynamodb");

const client = new DynamoDBClient({});
const documentClient = DynamoDBDocumentClient.from(client);

exports.handler = async (event) => {
  try {

    const userId = event.pathParameters.user_id;

    const params = {
      TableName: "user-table",
      Key: {
        uuid: userId
      }
    };

    const result = await documentClient.send(new GetCommand(params));

    return {
      statusCode: 200,
      body: JSON.stringify(result.Item)
    };

  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({
        message: "Error obteniendo usuario",
        error: error.message
      })
    };
  }
};