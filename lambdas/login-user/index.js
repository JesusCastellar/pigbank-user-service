const { DynamoDBClient } = require("@aws-sdk/client-dynamodb");
const { DynamoDBDocumentClient, ScanCommand } = require("@aws-sdk/lib-dynamodb");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const client = new DynamoDBClient({});
const dynamo = DynamoDBDocumentClient.from(client);

exports.handler = async (event) => {

    const body = JSON.parse(event.body);

    const data = await dynamo.send(new ScanCommand({
        TableName: "user-table"
    }));

    const user = data.Items.find(u => u.email === body.email);

    if (!user) {
        return { statusCode: 401 };
    }

    const valid = await bcrypt.compare(body.password, user.password);

    if (!valid) {
        return { statusCode: 401 };
    }

    const token = jwt.sign({ id: user.uuid }, "secret");

    return {
        statusCode: 200,
        body: JSON.stringify({ token })
    };
};