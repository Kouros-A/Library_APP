import express from 'express';
import bodyParser from 'body-parser';
import { DBconfig } from './modules/common.js';
import mysql from 'mysql2';
import profile from './routes/profile.js';
import student from './routes/student.js';
import librarian from './routes/librarian.js';
import users from './routes/users.js';
import stats from './routes/stats.js';
import books from './routes/books.js';
import reviews from './routes/reviews.js';
import borrowing from './routes/borrowing.js';
import booksinlibraries from './routes/booksinlibraries.js';
import admin from './routes/admin.js';

const app = express();
app.use(bodyParser.json({ limit: '50mb' }));
app.use(bodyParser.urlencoded({ limit: '50mb', extended: true }));
const port = process.env.PORT || 3003;
app.use('/profile', profile);
app.use('/student', student);
app.use('/librarian', librarian);
app.use('/users', users);
app.use('/stats', stats);
app.use('/books', books);
app.use('/reviews', reviews);
app.use('/borrowing', borrowing);
app.use('/booksinlibraries', booksinlibraries);
app.use('/admin', admin);
app.use(express.static('public'));
app.set('view engine', 'ejs');
app.use(bodyParser.json());

app.listen(port, () => {
	console.log(`App listening at http://locahost:${port}`);
});

const connection = mysql.createConnection(DBconfig, function (err) {
	if (!err) {
		console.log('Connected to DB');
	} else console.log('Error connecting to DB ' + err);
});

connection.connect(function (err) {
	if (err) {
		console.log('Error in the connection with the database:' + err);
	} else {
		console.log('Database Connected');
	}
});
