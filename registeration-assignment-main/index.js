const express = require('express');
const { resolve } = require('path');
const connectDB = require('./config/db')
const cors = require('cors')
const tasksRouter = require('./route/UserRoutes')

const app = express();
const port = 3010;
connectDB();

// parse JSON bodies
app.use(express.json());
app.use(cors());

app.use('/api/reg', tasksRouter);

app.use(express.static('static'));

app.get('/', (req, res) => {
  res.sendFile(resolve(__dirname, 'pages/index.html'));
});

app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});
