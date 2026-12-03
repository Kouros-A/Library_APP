import express from 'express';
import { isMissingData } from '../modules/common.js';
import mysql from 'mysql2';
import { DBconfig } from '../modules/common.js';
import resStatus from '../modules/resStatus.js';
import e from 'express';

const router = express.Router();

router.get('/booksByLibrary', async (req, res) => {
	try {
		const connection = await mysql.createConnection(DBconfig);
		const query =
			'SELECT library_id,COUNT(*) as count FROM booksinlibraries GROUP BY library_id';

		connection.query(query, (error, result) => {
			if (error) {
				console.info(error);
				res
					.status(resStatus.INTERNAL_SERVER_ERROR)
					.json({ message: 'Error getting books By Library', hasError: 1 });
			} else {
				res.status(resStatus.OK).json(result);
			}
		});
		await connection.end();
	} catch (error) {
		console.error(error);
		return res.sendStatus(resStatus.INTERNAL_SERVER_ERROR);
	}
});

router.get('/booksByGenre', async (req, res) => {
	try {
		const connection = await mysql.createConnection(DBconfig);
		const query = 'SELECT genre,COUNT(*) as count FROM books GROUP BY genre';

		connection.query(query, (error, result) => {
			if (error) {
				console.info(error);
				res
					.status(resStatus.INTERNAL_SERVER_ERROR)
					.json({ message: 'Error getting books By Genre', hasError: 1 });
			} else {
				res.status(resStatus.OK).json(result);
			}
		});
		await connection.end();
	} catch (error) {
		console.error(error);
		return res.sendStatus(resStatus.INTERNAL_SERVER_ERROR);
	}
});

router.get('/studentsByType', async (req, res) => {
	try {
		const connection = await mysql.createConnection(DBconfig);
		const query =
			'SELECT student_type,COUNT(*) as count FROM students GROUP BY student_type';

		connection.query(query, (error, result) => {
			if (error) {
				console.info(error);
				res
					.status(resStatus.INTERNAL_SERVER_ERROR)
					.json({ message: 'Error getting students by type', hasError: 1 });
			} else {
				res.status(resStatus.OK).json(result);
			}
		});
		await connection.end();
	} catch (error) {
		console.error(error);
		return res.sendStatus(resStatus.INTERNAL_SERVER_ERROR);
	}
});

router.post('/libraryNamesWithIds', async (req, res) => {
	const data = req.body;
	console.info(data);
	try {
		const connection = await mysql.createConnection(DBconfig);

		const query = `SELECT username FROM librarians WHERE library_id IN (${data})`;

		connection.query(query, (error, result) => {
			if (error) {
				console.info(error);
				res
					.status(resStatus.INTERNAL_SERVER_ERROR)
					.json({ message: 'Error getting library names', hasError: 1 });
			} else {
				return res.status(resStatus.OK).json(result);
			}
		});

		await connection.end();
	} catch (error) {
		console.info(error);
		return res.sendStatus(resStatus.INTERNAL_SERVER_ERROR);
	}
});

export default router;
