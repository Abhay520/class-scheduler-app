import express from 'express'
import mongoose from 'mongoose';
import register from './app/routes/register.route.ts'
import login from './app/routes/login.route.ts'
import rateLimit from 'express-rate-limit';
import session from 'express-session'
import createMemoryStore  from 'memorystore';

const hostname = 'localhost';
const port = 3005;
const MemoryStore = createMemoryStore(session)

const limiter = rateLimit({
  windowMs:  60 * 1000,
  max: 10,
});

const app = express()

const uri = `mongodb+srv://${process.env.db_username}_db_user:${process.env.db_password}@cluster0.bbpbfqq.mongodb.net/?appName=Cluster0`

app.use(express.urlencoded({ extended: true }))
app.use(express.json());


app.use('/class-scheduler-app/register', register)
app.use('/class-scheduler-app/login', login)

app.listen(port, hostname, () => {
    console.log(`Server running at http://${hostname}:${port}/class-scheduler-app/`);
})

mongoose.connect(uri).then(() => console.log("Database connected successfully"))

if (process.env.NODE_ENV === "production") {
  //socketManager()
  app.set('trust proxy', 1) // trust first proxy
  app.use(session({
    secret: process.env.SESSION_SECRET!,
    resave: false,
    saveUninitialized: true,
    proxy : true,
    cookie: { secure: true , maxAge : 10 * 60 * 1000},
    store: new MemoryStore({
      checkPeriod: 10 * 60 * 1000
    }),
  }))
}
else if (process.env.NODE_ENV === "development") {
  app.use(session({ 
    secret: process.env.SESSION_SECRET!, 
    resave: false, 
    saveUninitialized: true 
   }))
}
