
require('dotenv').config()
const connectdb=require('./src/config/connectdb')
const app=require('./src/app')


connectdb()

app.listen(2000,()=>{
    console.log('server is running.....')
})