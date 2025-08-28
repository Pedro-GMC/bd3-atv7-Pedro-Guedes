const database = "BD3-NoSQL-Produtos" 

const collection = "bd3-nosql-atv7";

use(database)

db["bd3-nosql-atv7"].find(
    {valor:{$gte: 500, $lte:950}}
)