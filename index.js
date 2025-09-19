const http = require('http')
const fs = require('fs')
const { error } = require('console')
const { json } = require('stream/consumers')
const { act } = require('react')

const host =  '127.0.0.1'
const port = 7000

const server = http.createServer((req, res) => {
    switch(true){
        case req.url === '/' && req.method === 'GET':
            res.setHeader('content-type', 'application/json; charset:utf-8');
            res.writeHead(200)
            res.end(JSON.stringify({message: 'hello'}))
            break;
        case req.url === '/actors' && req.method === 'GET':
            fs.readFile('./actors.json', (err, file) => {
                if (err) {
                    res.setHeader('content-type', 'application/json; charset:utf-8');
                    res.writeHead(500)
                    res.end(JSON.stringify({error: 'szerverhiba fil olvasasokar'}))
                }
                res.setHeader('content-type', 'application/json; charset:utf-8');
                    res.writeHead(200)
                    res.end(file)
            });
            break
            case req.url === '/actors' && req.method === 'POST':
                let body = ''
                req.on('data', (chunk) => {
                    body += chunk.toString()
                })

                req.on('end', () => {
                   const newActor = JSON.parse(body)

                    fs.readFile('./actors.json', (err, file) => {
                        if (err) {
                            res.setHeader('content-type', 'application/json; charset:utf-8');
                            res.writeHead(500)
                            res.end(JSON.stringify({error: 'szerverhiba fil olvasasokar'}))
                            return
                        }

                        const actors = JSON.parse(file)

                        let maxID = 0
                        for (const actor of actors) {
                            if(actor.id > maxID) {maxID = actor.id}
                        }

                        newActor.id = maxID + 1
                        actor.push(newActor)

                        fs.writeFile('./actors.json', actors,  () => {
                            res.end(JSON.stringify(actors), () => {
                                res.setHeader('content-type', 'application/json; charset:utf-8');
                                res.statusCode = 201
                                res.end(JSON.stringify({error: 'szerverhiba fil olvasasokar'}))
                            })
                        })
                    })


                })
                
                break
        default: 
            res.setHeader('content-type', 'application/json; charset:utf-8');
            res.writeHead(404)
            res.end(JSON.stringify({error: '404'}))
    }
})

server.listen(port, host, () => {
    console.log("szerver fut" + host + port);
    
})