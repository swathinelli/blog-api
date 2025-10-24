require("dotenv").config()
const mongoose = require('mongoose');
const app = require('./app');

const PORT = process.env.PORT || 5000;
// console.log('Mongo URI:--->');
// console.log('Mongo URI:', process.env.MONGODB_URI);
mongoose.connect(process.env.MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => {
        console.log(`Server is running on http://localhost:${PORT}`);
    });
})
.catch(err => {
    console.error('Database connection error:', err);
});