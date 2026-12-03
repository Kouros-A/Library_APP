import express from 'express';
import { isMissingData } from '../modules/common.js';
import mysql from 'mysql2';
import { DBconfig } from '../modules/common.js';
import e from 'express';

const router = express.Router();

router.post('/addToLibrary', async (req, res) => {
	const data = req.body;

	try {
		const connection = await mysql.createConnection(DBconfig);

		const query = `UPDATE booksinlibraries SET available = 'true' WHERE isbn = '${data.isbn}' AND library_id = '${data.library_id}'`;

		console.info(query);
		connection.query(query, (error, result) => {
			if (error) {
				res.status(500).json({ message: 'Error Add Availability Of A Book' });
			} else {
				console.info(result);
				if (result.affectedRows == 0) {
					console.info('Book Isbn Not Found');
					res.status(200).json({
						message: 'Book Isbn Not Exists',
						changed: 0,
					});
				} else {
					if (result.changedRows == 0) {
						res.status(200).json({
							message: 'Book is Already Available',
							changed: 0,
						});
					} else {
						res.status(200).json({
							message: 'Book Availability Added Successfully',
							changed: 1,
						});
					}
				}
			}
		});

		await connection.end();
	} catch (error) {
		console.error(error);
		return res.sendStatus(500);
	}
});

export default router;
