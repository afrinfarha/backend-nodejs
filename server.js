const app = require('./src/app');
const db= require('./src/db/db');


db()

const port=3000;
app.listen(port, ()=>{
    console.log('server is running on port',port);
});


