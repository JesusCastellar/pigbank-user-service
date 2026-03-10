const { S3Client, PutObjectCommand } = require("@aws-sdk/client-s3");
const { DynamoDBClient } = require("@aws-sdk/client-dynamodb");
const { DynamoDBDocumentClient, UpdateCommand } = require("@aws-sdk/lib-dynamodb");
const { v4: uuidv4 } = require("uuid");

const s3 = new S3Client({});
const dynamo = DynamoDBDocumentClient.from(new DynamoDBClient({}));

exports.handler = async (event) => {

    const id = event.pathParameters.user_id;
    const body = JSON.parse(event.body);

    const buffer = Buffer.from(body.image, "base64");

    const fileName = `${uuidv4()}.jpg`;

    await s3.send(new PutObjectCommand({
        Bucket: process.env.BUCKET,
        Key: fileName,
        Body: buffer
    }));

    await dynamo.send(new UpdateCommand({
        TableName: "user-table",
        Key: { uuid: id },
        UpdateExpression: "set image = :i",
        ExpressionAttributeValues: {
            ":i": fileName
        }
    }));

    return {
        statusCode: 200
    };
};