const express = require('express');
const cors = require('cors');
const http = require('http');
const {Server} = require('socket.io');
const fs = require('fs').promises;

const port = 2030;

const app = express();
app.use(express.json());
app.use(cors());

const server = http.createServer(app);

const io = new Server(server, {
    cors: {
        origin: 'http://localhost:3000',
        methods: ['GET', 'POST', 'PUT', 'PATCH']
    }
});

io.on('connection', (socket) =>{
    console.log(`User connected: ${socket?.id}`);

    socket.on('someone_is_typing', async (data) => {
        console.log({data});
        io.emit('broadcast_someone_is_typing', data);
    });

    socket.on('send_message', async (data) => {
        console.log({data});
        io.emit('broadcast_message', data);
    });
});



app.get('/getMockMessages', (req, res) => {
    try {
        const conversationId = req?.query?.conversationId;
        fs.readFile('mocks/mockMessages.json', 'utf8').then(data => {
            let mockConversationsMessages = JSON.parse(data);
            if (!!conversationId) {
                mockConversationsMessages = mockConversationsMessages?.find(conversation => conversation?.conversationId == conversationId) || [];
            }
            const responseCode = 200;
            res.status(responseCode).json({
                transactionId: crypto.randomUUID(),
                responseCode,
                message: 'Operación Exitosa',
                data: mockConversationsMessages
            })
        })
            .catch(error => {
                console.error(error);
                res.status(500).json("status: Error");
            });
    }
    catch (error) {
        console.error(error);
        const responseCode = 500;
        res.status(responseCode).json({
            transactionId: crypto.randomUUID(),
            responseCode,
            message: 'Internal Server Error',
            data: error
        });
    }
});

app.post('/updateMessagesByConversation', async (req, res) => {
    try {
        let responseCode = 200;
        const obligatorieParams = ['conversationId', 'message', 'sender'];
        const validateParams = obligatorieParams.map(param => {
            let findInformation = Object.keys(req?.body || {})?.find(property => property == param) ? req?.body[param] : null;
            return {
                error: !findInformation,
                param
            }
        })
            ?.reduce((acum, current, index) =>
                current.error
                    ? `${acum}${current.param}${obligatorieParams.length - 1 != index ? ', ' : '.'}`
                    : acum, '');

        if (validateParams?.length > 0) {
            let responseMessage = `Falta campo requerido: ${validateParams}`;
            responseCode = 400;
            res.status(responseCode).json({
                transactionId: crypto.randomUUID(),
                responseCode,
                message: responseMessage,
                data: []
            });
        }
        else {
            const fileName = 'mocks/mockMessages.json';
            fs.readFile(fileName, 'utf8').then(data => {
                let mockConversationsMessages = JSON.parse(data);
                let messageElement = {
                    sender: req.body.sender,
                    message: req.body.message
                }
                let findConversationIndex = mockConversationsMessages?.findIndex(conversation => conversation.conversationId == req.body.conversationId);

                if (findConversationIndex >= 0) {
                    mockConversationsMessages[findConversationIndex].messages = (mockConversationsMessages[findConversationIndex]?.messages || []).concat([messageElement]);
                    mockConversationsMessages[findConversationIndex].lastUpdateDate = new Date();

                    fs.writeFile(fileName, JSON.stringify(mockConversationsMessages)).then((data => {
                        console.log('file successfully update');
                        responseCode = 200;
                        res.status(responseCode).json({ findConversation: findConversationIndex, mockConversationsMessages });
                    }))
                        .catch(error => {
                            responseCode = 500;
                            res.status(responseCode).json({
                                transactionId: crypto.randomUUID(),
                                responseCode,
                                message: error,
                                data: []
                            });
                        })


                }
                else {
                    res.status(responseCode).json({
                        transactionId: crypto.randomUUID(),
                        responseCode,
                        message: `No se ha encontrado información conversación: ${req.body.conversationId}`,
                        data: []
                    })
                }

                // const responseCode = 200;
                // res.status(responseCode).json({
                //     transactionId: crypto.randomUUID(),
                //     responseCode,
                //     message: 'Operación Exitosa',
                //     data: mockConversationsMessages
                // })
            })
        }

    }
    catch (error) {
        console.error(error);
        const responseCode = 500;
        res.status(responseCode).json({
            transactionId: crypto.randomUUID(),
            responseCode,
            message: 'Internal Server Error',
            data: error
        });
    }
});

app.get('/getMockConversations', (request, response) => {
    try {
        const requester = request?.query?.requesterId;
        fs.readFile('mocks/mockConversations.json', 'utf8').then(data => {
            let mockConversationsMdt = JSON.parse(data);
            if (!!requester) {
                mockConversationsMdt = mockConversationsMdt?.filter(conversation => !!conversation?.members?.find(member => member?.userId == requester)) || [];
            }
            const responseCode = 200;
            response.status(responseCode).json({
                transactionId: crypto.randomUUID(),
                responseCode,
                message: 'Operación Exitosa',
                data: mockConversationsMdt
            })
        })
            .catch(error => {
                console.error(error);
                response.status(500).json("status: Error");
            });
    }
    catch (error) {
        console.error(error);
        const responseCode = 500;
        res.status(responseCode).json({
            transactionId: crypto.randomUUID(),
            responseCode,
            message: 'Internal Server Error',
            data: error
        });
    }
});




// Start the server and listen on the specified port
// app.listen(port, () => {
server.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});