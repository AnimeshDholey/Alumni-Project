const  express = require('express');
const cors=require('cors');
const helmet=require('helmet');
const morgan=require('morgan');
const rateLimit=require('express-rate-limit');
require('dotenv').config();
const connectDB=require('./config/database');
const errorHandler=require('./middleware/errorHandler');
const alumniRoutes=require('./routes/alumniRoutes');

const app=express();

connectDB();
app.use(helmet());
const limiter=rateLimit({
    windowMs:15*60*1000,
    max:100
});
app.use(limiter);
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));
app.use('/api/alumni', alumniRoutes);

app.get('api/helth',(req,res)=>{
    res.status(200).json({
        status:'ok',
        message:'Alumni protal api is runing',
        timestamp: new Date().toISOString()
    });
})

// 404 handler — apply to any request that reaches here (no path string)
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});


app.use(errorHandler);
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});