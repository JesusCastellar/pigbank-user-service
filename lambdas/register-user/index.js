const { DynamoDBClient } = require("@aws-sdk/client-dynamodb");
const { DynamoDBDocumentClient, PutCommand } = require("@aws-sdk/lib-dynamodb");
const { SQSClient, SendMessageCommand } = require("@aws-sdk/client-sqs");

const { v4: uuidv4 } = require("uuid");
const bcrypt = require("bcryptjs");

const client = new DynamoDBClient({});
const dynamo = DynamoDBDocumentClient.from(client);

const sqs = new SQSClient({});

exports.handler = async (event) => {

    const body = JSON.parse(event.body);

    const id = uuidv4();

    const password = await bcrypt.hash(body.password, 10);

    const user = {
        uuid: id,
        name: body.name,
        lastName: body.lastName,
        email: body.email,
        password: password,
        document: body.document
    };

    await dynamo.send(new PutCommand({
        TableName: "user-table",
        Item: user
    }));

    await sqs.send(new SendMessageCommand({
        QueueUrl: process.env.CARD_QUEUE,
        MessageBody: JSON.stringify({
            userId: id,
            request: "DEBIT"
        })
    }));

    return {
        statusCode: 200,
        body: JSON.stringify(user)
    };
};