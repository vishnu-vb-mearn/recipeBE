const jsonserver = require('json-server')



const server = jsonserver.create()


server.use(jsonserver.defaults())


const route = jsonserver.router('db.json')


server.use(route)


server.listen(3000,()=>{
    console.log('server is running in port',3000)
})