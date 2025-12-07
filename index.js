import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';
import cron from './utils/cron.js';
import authRoutes from './routes/Auth.js';
import productRoutes from './routes/Product.js';
import orderRoutes from './routes/Order.js';
import cartRoutes from './routes/Cart.js';
import brandRoutes from './routes/Brand.js';
import categoryRoutes from './routes/Category.js';
import userRoutes from './routes/User.js';
import addressRoutes from './routes/Address.js';
import reviewRoutes from './routes/Review.js';
import wishlistRoutes from './routes/Wishlist.js';
import { connectToDB } from './database/db.js';

import path from 'path';
import { fileURLToPath } from 'url';

// ES module __dirname equivalent:
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// server init
const server = express();

// database connection
connectToDB();
cron.start();

// middlewares
server.use(
  cors({
    origin: process.env.ORIGIN,
    credentials: true,
    exposedHeaders: ['X-Total-Count'],
    methods: ['GET', 'POST', 'PATCH', 'DELETE']
  })
);
server.use(express.json());
server.use(cookieParser());
server.use(morgan('tiny'));

// routeMiddleware
server.use('/auth', authRoutes);
server.use('/users', userRoutes);
server.use('/products', productRoutes);
server.use('/orders', orderRoutes);
server.use('/cart', cartRoutes);
server.use('/brands', brandRoutes);
server.use('/categories', categoryRoutes);
server.use('/address', addressRoutes);
server.use('/reviews', reviewRoutes);
server.use('/wishlist', wishlistRoutes);

server.use(express.static(path.join(__dirname, "/frontend/build")));

server.get("*", (req, res) => {
    res.sendFile(path.resolve(__dirname, "frontend", "build", "index.html"), function (err) {
        if (err) {
            res.status(500).send(err)
        }
    });
});


// server.get('/', (req, res) => {
//   res.status(200).json({ message: 'running' });
// });

server.listen(8000, () => {
  console.log('server [STARTED] ~ http://localhost:8000');
});