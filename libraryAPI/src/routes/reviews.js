import express from 'express';
import mysql from 'mysql2';
import { isMissingData } from '../modules/common.js';
import resStatus from '../modules/resStatus.js';
import { getErrorJsonResponse } from '../modules/common.js';
import { DBconfig } from '../modules/common.js';

const router = express.Router();

router.post('/review', async (req, res) => {
	/* get books with status returned or borrowed with user id */

	const data = req.body;

	try {
		const connection = await mysql.createConnection(DBconfig);

		const query = `INSERT INTO reviews (user_id,isbn,reviewText,reviewScore) VALUES (${data.userID}, '${data.isbn}', '${data.message}', ${data.score})`;

		connection.query(query, (error, result) => {
			if (error) {
				console.info(error);
				res.status(500).json({ message: 'Error Posting Review' });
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
