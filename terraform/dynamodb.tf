resource "aws_dynamodb_table" "usuarios_dynamo" {

  name         = "user-table"
  billing_mode = "PAY_PER_REQUEST"

  hash_key  = "uuid"
  range_key = "document"

  attribute {
    name = "uuid"
    type = "S"
  }

  attribute {
    name = "document"
    type = "S"
  }

}