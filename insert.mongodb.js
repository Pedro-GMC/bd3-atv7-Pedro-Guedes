const database = "BD3-NoSQL-Produtos" 

const collection = "bd3-nosql-atv7";

use(database);

db['bd3-nosql-atv7'].insertMany(
    [
        {
            "cod_produto": 1,
            "nome_produto": "liquidificador",
            "desc_prduto": "Aparato para liquifazer e ou batere alimentos",
            "valor": 325.99
        },
        {
            "cod_produto": 2,
            "nome_produto": "Air-Fryer",
            "desc_prduto": "Aparato elétrico para fritar alimentos sem uso de óleo",
            "valor": 570.55
        },
        {
            "cod_produto": 3,
            "nome_produto": "Microondas",
            "desc_prduto": "Aparato elétrico usado para esquentar comida",
            "valor": 800.00
        },
        {
            "cod_produto": 4,
            "nome_produto": "Fogão",
            "desc_prduto": "Fogão 4 bocas preto",
            "valor": 950.99
        },
        {
            "cod_produto": 5,
            "nome_produto": "Lava-Louças",
            "desc_prduto": "Aparelho para automatizar a lavagem de pratos, copos e talheres",
            "valor": 699.34
        },
        {
            "cod_produto": 6,
            "nome_produto": "Poltrona",
            "desc_prduto": "Poltrona reclinavél branca com forro de algodão",
            "valor": 780.99
        },
        {
            "cod_produto": 7,
            "nome_produto": "Cafeteira",
            "desc_prduto": "Cafeteira elétrica com uso de capsulas",
            "valor": 299.50
        },
        {
            "cod_produto": 8,
            "nome_produto": "Ferro De Passar",
            "desc_prduto": "Ferro moderno multi-função para todo tipo de roupa",
            "valor": 300.99
        },
        {
            "cod_produto": 9,
            "nome_produto": "Kit-Panela",
            "desc_prduto": "Um kit com duas frigideiras e duas panelas comuns",
            "valor": 420.69
        },
        {
            "cod_produto": 10,
            "nome_produto": "Lousa",
            "desc_prduto": "Lousa branca moderna, para uso de canetões",
            "valor": 1000.10
        }
        

        
           
    ]
)