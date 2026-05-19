const http = require('http');

const hostname = '127.0.0.1';
const port = 3000;
// Não pode ser portas reservadas do sistemas. Por exemplo, 22, 80, 403, 21 (ftp)... Acima da 186 pode usar qualquer porta

// Função para manipular requisições 
const requestHandler = (req, res) => {
    // req é Request e o Res é Response
    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/json');

    // Definindo a lógica da Rota 
    if (req.url === '/hello' && req.metod === 'GET') {
        res.end(JSON.stringify({
            message: 'Olá Mundo!'
        }));
    } else {
        res.statusCode = 404;
        res.end(JSON.stringify({
            error: 'Rota não encontrada'
        }));
    }
};

// Criando o servidor 
const server = http.createServer(requestHandler);

// Inciciando o servidor 
server.listen(port, hostname, () => {
    console.log(`Servidor rodando em http>//&{hostname}:&{port}/`)
});
