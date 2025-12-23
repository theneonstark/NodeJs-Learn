// // commonjs statement
// let http = require('http') 

// modulejs statement import is used in production
// import http from 'http'

// let server = http.createServer((req,res)=>{
//  res.end("<h1 style='text-align:center;color:red;'>HI everyone,I am back</h1>")
// })

// server.listen(3000)




// Expressjs

// import express from 'express'
// import path from 'path'
// import { fileURLToPath } from 'url'

// const app = express()

// // const __filename = fileURLToPath(import.meta.url)
// // const __dirname = path.dirname(__filename)

// //or

// const __dirname = import.meta.dirname

//always focus on package.json file , for relative path not server file
// app.use('/static',express.static('public'))
// app.use('/assets',express.static('./src/assets'))

// console.log([__dirname,import.meta])

// app.get('/',(req,res)=>{
//  res.send("<h1 align='center'>welcome to express js</h1>")
// })

// app.get('/home2',(req,res)=>{
//     // console.log(path)
//     res.sendFile(path.join(__dirname,'./views/index.html'))
// })


// app.post('/formdata',(req,res)=>{
//     res.sendFile(path.join(__dirname,'./views/form.html'))
// })

// app.set('view engine','ejs')
// app.set('views',path.join(__dirname,'./views'))


// app.get('/test',(req,res)=>{
//     res.render('demo',{myname:"Abhishek"})
// }) dynamic changes from ejs value...

// let routes = [
//                 {route:'/home',tdata:'home'},
//                 {route:'/about',tdata:'about'},
//                 {route:'/contactus',tdata:'contactus'},
//                 {route:'/login',tdata:'login'},
//                 {route:'/signup',tdata:'signup'},
//                 {route:'/service',tdata:'service'},
//                 {route:'/product',tdata:'product'},
//                 {route:'/info',tdata:'info'},
//                 {route:'/helpline',tdata:'helpline'}
//              ];

// routes.forEach((route)=>{

//     app.get(route.route,(req,res)=>{
//         res.render(route.tdata, { 
//             title: route.tdata,
//             myroutes: routes
//         });
//     });

// });
import express from 'express'
import path from 'path'
import dotenv from 'dotenv'

const app = express();

const __dirname = import.meta.dirname;

// Static files
app.use("/static", express.static("public"));
app.use("/assets", express.static("./src/assets"));
dotenv.config({path:'./.env'})

// View engine setup
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "./views"));

app.get('/',function(req,res){
    res.render('./pages/home')
})

app.get('/about',function(req,res){
    res.render('./pages/about')
})

app.get('/service',function(req,res){
    res.render('./pages/service')
})

app.get('/skill',function(req,res){
    res.render('./pages/skill')
})

app.get('/contact',function(req,res){
    res.render('./pages/contact')
})

// app.listen(5000,(req,res)=>{
// console.log("server listen on port 5000")
// })
 
let port = process.env.PORT
console.log(process.env)
app.listen(port,(req,res)=>{
    console.log(`server listen on port ${port}`)
})