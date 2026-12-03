import express from 'express';
import { isMissingData } from '../modules/common.js';
import mysql from 'mysql2';
import { DBconfig } from '../modules/common.js';
import e from 'express';

const router = express.Router();

router.post('/', async (req, res) => {
	/* get all books */

	try {
		const connection = await mysql.createConnection(DBconfig);

		const query = `SELECT * FROM books`;

		connection.query(query, (error, result) => {
			if (error) {
				res.status(500).json({ message: 'Error getting books' });
			} else {
				res.status(200).json(result);
			}
		});
		await connection.end();
	} catch (error) {
		console.error(error);
		return res.sendStatus(500);
	}
});

router.post('/add', async (req, res) => {
	const book = req.body;
	try {
		const connection = await mysql.createConnection(DBconfig);

		const isBadReq = isMissingData(
			book,
			book?.isbn,
			book?.title,
			book?.authors,
			book?.genre,
			book?.pages,
			book?.publicationyear,
			book?.url,
			book?.photo
		);

		if (isBadReq) {
			res.status(400).send('Bad Request');
			return;
		}

		const query = `INSERT INTO books (isbn, title, authors,genre,pages,publicationyear,url,photo) VALUES ('${book.isbn}', '${book.title}', '${book.authors}', '${book.genre}', '${book.pages}', '${book.publicationyear}', '${book.url}', '${book.photo}')`;

		connection.query(query, (error, result) => {
			if (error) {
				res.status(500).json({ message: 'Error getting books' });
			} else {
				res.status(200).json(result);
			}
		});

		await connection.end();
	} catch (error) {
		console.error(error);
		return res.sendStatus(500);
	}
});

router.post('/exists', async (req, res) => {
	const isbn = req.body.isbn;
	try {
		const connection = await mysql.createConnection(DBconfig);
		const query = `SELECT * FROM books WHERE ISBN = ${isbn}`;
		connection.query(query, (error, result) => {
			if (error) {
				res.status(500).json(false);
			} else {
				if (result.length > 0) res.status(200).json(true);
			}
		});
	} catch (error) {
		console.error(error);
		return res.sendStatus(500);
	}
});

router.post('/filters', async (req, res) => {
	/* get all books */

	const filters = req.body;
	try {
		const connection = await mysql.createConnection(DBconfig);
		var query = `SELECT * FROM books WHERE genre='${filters.genre}' AND pages BETWEEN ${filters.numberOfPages[0]} AND ${filters.numberOfPages[1]}
		AND LOWER(authors) LIKE '%${filters.authors}%' AND LOWER(title) LIKE '%${filters.title}%'  AND publicationyear BETWEEN '${filters.fromPublicationYear}' AND '${filters.toPublicationYear}'`;

		if (filters.genre == 'All') {
			query = `SELECT * FROM books WHERE pages BETWEEN ${filters.numberOfPages[0]} AND ${filters.numberOfPages[1]}
		AND LOWER(authors) LIKE '%${filters.authors}%' AND LOWER(title) LIKE '%${filters.title}%'  AND publicationyear BETWEEN '${filters.fromPublicationYear}' AND '${filters.toPublicationYear}'`;
			if (filters.authors == '') {
				query = `SELECT * FROM books WHERE pages BETWEEN ${filters.numberOfPages[0]} AND ${filters.numberOfPages[1]}
		AND LOWER(title) LIKE '%${filters.title}%' AND publicationyear BETWEEN '${filters.fromPublicationYear}' AND '${filters.toPublicationYear}'`;
			}
			if (filters.title == '') {
				query = `SELECT * FROM books WHERE pages BETWEEN ${filters.numberOfPages[0]} AND ${filters.numberOfPages[1]}
		AND  LOWER(authors) LIKE '%${filters.authors}%' AND publicationyear BETWEEN '${filters.fromPublicationYear}' AND '${filters.toPublicationYear}'`;
			}
			if (filters.title == '' && filters.authors == '') {
				query = `SELECT * FROM books WHERE pages BETWEEN ${filters.numberOfPages[0]} AND ${filters.numberOfPages[1]} AND publicationyear BETWEEN '${filters.fromPublicationYear}' AND '${filters.toPublicationYear}'`;
			}
		} else {
			if (filters.authors == '') {
				query = `SELECT * FROM books WHERE genre='${filters.genre}' AND pages BETWEEN ${filters.numberOfPages[0]} AND ${filters.numberOfPages[1]}
		AND  LOWER(title) LIKE '%${filters.title}%' AND publicationyear BETWEEN '${filters.fromPublicationYear}' AND '${filters.toPublicationYear}'`;
			}
			if (filters.title == '') {
				query = `SELECT * FROM books WHERE genre='${filters.genre}' AND pages BETWEEN ${filters.numberOfPages[0]} AND ${filters.numberOfPages[1]}
		AND LOWER(authors) LIKE '%${filters.authors}%' AND publicationyear BETWEEN '${filters.fromPublicationYear}' AND '${filters.toPublicationYear}'`;
			}
			if (filters.title == '' && filters.authors == '') {
				query = `SELECT * FROM books WHERE genre='${filters.genre}' AND pages BETWEEN ${filters.numberOfPages[0]} AND ${filters.numberOfPages[1]}
		AND publicationyear BETWEEN '${filters.fromPublicationYear}' AND '${filters.toPublicationYear}'`;
			}
		}
		console.info(query);
		connection.query(query, (error, result) => {
			if (error) {
				res.status(500).json({ message: 'Error getting books' });
				console.info(error);
			} else {
				console.info(result);
				res.status(200).json(result);
			}
		});
		await connection.end();
	} catch (error) {
		console.error(error);
		return res.sendStatus(500);
	}
});

router.post('/borrowedOrReturned', async (req, res) => {
	/* get all books */

	const library_id = req.body;

	try {
		const connection = await mysql.createConnection(DBconfig);

		//const query =
		//"SELECT students.user_id,students.username,books.isbn,books.title, FROM books,students WHERE isbn IN (SELECT isbn FROM booksinlibraries WHERE bookcopy_id IN (SELECT bookcopy_id FROM borrowing WHERE status='returned' OR status='borrowed')) ";

		const query = `SELECT students.user_id,students.username,books.isbn,books.title,borrowing.status FROM books,students,booksinlibraries,borrowing WHERE booksinlibraries.isbn = books.isbn AND booksinlibraries.bookcopy_id = borrowing.bookcopy_id AND booksinlibraries.library_id = '${library_id.librarianId}' AND borrowing.user_id = students.user_id AND (borrowing.status='returned' OR borrowing.status='borrowed') `;

		connection.query(query, (error, result) => {
			if (error) {
				console.info(error);
				res
					.status(500)
					.json({ message: 'Error getting Borrowed Or Returned Books' });
			} else {
				res.status(200).json(result);
			}
		});
		await connection.end();
	} catch (error) {
		console.error(error);
		return res.sendStatus(500);
	}
});

router.post('/successORborrowed', async (req, res) => {
	/* get books with status returned or borrowed with user id */

	const user_id = req.body;

	try {
		const connection = await mysql.createConnection(DBconfig);

		//const query =
		//"SELECT students.user_id,students.username,books.isbn,books.title, FROM books,students WHERE isbn IN (SELECT isbn FROM booksinlibraries WHERE bookcopy_id IN (SELECT bookcopy_id FROM borrowing WHERE status='returned' OR status='borrowed')) ";

		const query = `SELECT  DISTINCT books.isbn,books.title,borrowing.status,borrowing.fromdate,borrowing.todate,librarians.libraryname FROM librarians,books,students,booksinlibraries,borrowing WHERE booksinlibraries.isbn = books.isbn AND booksinlibraries.bookcopy_id = borrowing.bookcopy_id AND booksinlibraries.library_id = librarians.library_id AND borrowing.user_id = '${user_id.id}' AND (borrowing.status='successEnd' OR borrowing.status='borrowed') `;

		connection.query(query, (error, result) => {
			if (error) {
				console.info(error);
				res
					.status(500)
					.json({ message: 'Error getting Borrowed Or Returned Books' });
			} else {
				res.status(200).json(result);
			}
		});
		await connection.end();
	} catch (error) {
		console.error(error);
		return res.sendStatus(500);
	}
});

router.post('/availableLibraries', async (req, res) => {
	/* get libraries information for book with isbn that are available */

	const isbn = req.body;

	try {
		const connection = await mysql.createConnection(DBconfig);

		const query = `SELECT  DISTINCT librarians.libraryname,librarians.libraryinfo,librarians.telephone,librarians.personalpage,librarians.lat,librarians.lon FROM librarians,booksinlibraries WHERE booksinlibraries.isbn = ${isbn.isbn} AND booksinlibraries.library_id = librarians.library_id  AND (booksinlibraries.available = 'true') `;

		connection.query(query, (error, result) => {
			if (error) {
				console.info(error);
				res
					.status(500)
					.json({ message: 'Error getting libraries available with sbn' });
			} else {
				res.status(200).json(result);
			}
		});
		await connection.end();
	} catch (error) {
		console.error(error);
		return res.sendStatus(500);
	}
});

export default router;
