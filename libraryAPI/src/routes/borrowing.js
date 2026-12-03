import express from 'express';
import { isMissingData } from '../modules/common.js';
import mysql from 'mysql2';
import { DBconfig } from '../modules/common.js';
import e from 'express';

const router = express.Router();

router.post('/requested', async (req, res) => {
	const library_id = req.body;

	try {
		const connection = await mysql.createConnection(DBconfig);

		const query = `SELECT borrowing.borrowing_id,students.user_id,students.username,books.isbn,books.title,booksinlibraries.available FROM books,students,booksinlibraries,borrowing WHERE booksinlibraries.isbn = books.isbn AND booksinlibraries.bookcopy_id = borrowing.bookcopy_id AND booksinlibraries.library_id = '${library_id.id}' AND borrowing.user_id = students.user_id AND (borrowing.status='requested') `;

		connection.query(query, (error, result) => {
			if (error) {
				console.info(error);
				res
					.status(500)
					.json({ message: 'Error getting Requested Books for Library id' });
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

router.post('/approve', async (req, res) => {
	const borrow_id = req.body;

	try {
		const connection = await mysql.createConnection(DBconfig);

		const query = `UPDATE borrowing SET status='borrowed' WHERE borrowing_id = '${borrow_id.id}'`;

		connection.query(query, (error, result) => {
			if (error) {
				console.info(error);
				res.status(500).json({ message: 'Error Approving Borrow' });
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
