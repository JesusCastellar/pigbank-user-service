const { DynamoDBClient } = require("@aws-sdk/client-dynamodb");
const { DynamoDBDocumentClient, UpdateCommand } = require("@aws-sdk/lib-dynamodb");

const client = new DynamoDBClient({});
const dynamo = DynamoDBDocumentClient.from(client);

exports.handler = async (event) => {

    const id = event.pathParameters.user_id;

    const body = JSON.parse(event.body);

    await dynamo.send(new UpdateCommand({
        TableName: "user-table",
        Key: {
            uuid: id
        },
        UpdateExpression: "set address = :a, phone = :p",
        ExpressionAttributeValues: {
            ":a": body.address,
            ":p": body.phone
        }
    }));

    return {
        statusCode: 200
    };
};