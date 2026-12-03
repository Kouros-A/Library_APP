import express from 'express';
import mysql from 'mysql2';
import { isMissingData } from '../modules/common.js';
import resStatus from '../modules/resStatus.js';
import { getErrorJsonResponse } from '../modules/common.js';
import { DBconfig } from '../modules/common.js';

const router = express.Router();

router.get('/username/:username', async (req, res) => {
	const query = `SELECT username FROM students WHERE username = '${req.params.username}' UNION SELECT username FROM librarians WHERE username = '${req.params.username}'`;
	const connection = await mysql.createConnection(DBconfig);

	connection.query(query, (error, result) => {
		if (error) {
			console.error(error);
			return res.sendStatus(resStatus.INTERNAL_SERVER_ERROR);
		} else {
			if (result.length > 0) {
				return res.status(resStatus.OK).json({
					hasError: 1,
					message: 'User already registered with this username',
				});
			} else {
				return res
					.status(resStatus.OK)
					.json({ hasError: 0, message: 'User not registered' });
			}
		}
	});
	await connection.end();
});

router.get('/email/:email', async (req, res) => {
	const query = `SELECT email FROM students WHERE email = '${req.params.email}' UNION SELECT email FROM librarians WHERE email = '${req.params.email}'`;
	const connection = await mysql.createConnection(DBconfig);

	connection.query(query, (error, result) => {
		if (error) {
			console.error(error);

			return res.sendStatus(resStatus.INTERNAL_SERVER_ERROR);
		} else {
			if (result.length > 0)
				return res.status(resStatus.OK).json({
					hasError: 1,
					message: 'User already registered with this email',
				});
			else
				return res
					.status(resStatus.OK)
					.json({ hasError: 0, message: 'User not registered' });
		}
	});
	await connection.end();
});

router.get('/student_id/:student_id', async (req, res) => {
	const query = `SELECT student_id FROM students WHERE student_id = '${req.params.student_id}'`;
	const connection = await mysql.createConnection(DBconfig);

	connection.query(query, (error, result) => {
		if (error) {
			console.error(error);
			return res.sendStatus(resStatus.INTERNAL_SERVER_ERROR);
		} else {
			if (result.length > 0)
				return res.status(resStatus.OK).json({
					hasError: 1,
					message: 'User already registered with this student id',
				});
			else
				return res
					.status(resStatus.OK)
					.json({ hasError: 0, message: 'User not registered' });
		}
	});
	await connection.end();
});

export default router;
