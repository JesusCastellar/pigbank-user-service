const { DynamoDBClient } = require("@aws-sdk/client-dynamodb");
const { DynamoDBDocumentClient, GetCommand } = require("@aws-sdk/lib-dynamodb");

const dynamo = DynamoDBDocumentClient.from(new DynamoDBClient({}));

exports.handler = async (event) => {

    const id = event.pathParameters.user_id;

    const data = await dynamo.send(new GetCommand({
        TableName: "user-table",
        Key: {
            uuid: id
        }
    }));

    return {
        statusCode: 200,
        body: JSON.stringify(data.Item)
    };
};