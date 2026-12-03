import express from 'express';
import { isMissingData } from '../modules/common.js';
import mysql from 'mysql2';
import { DBconfig } from '../modules/common.js';
import e from 'express';

const router = express.Router();

router.post('/student/edit', async (req, res) => {
	const newInfo = req.body;
	newInfo.birthdate = new Date(newInfo.birthdate).toISOString().split('T')[0];
	try {
		const isBadReq = isMissingData(
			newInfo?.user_id,
			newInfo?.password,
			newInfo?.firstname,
			newInfo?.lastname,
			newInfo?.birthdate,
			newInfo?.gender,
			newInfo?.country,
			newInfo?.city,
			newInfo?.address,
			newInfo?.student_type,
			newInfo?.telephone,
			newInfo?.personalpage
		);
		console.info(newInfo);
		if (isBadReq) {
			res.status(400).send('Bad Request');
			return;
		}

		const connection = await mysql.createConnection(DBconfig);

		const query = `UPDATE students SET password = '${newInfo.password}', firstname = '${newInfo.firstname}', lastname = '${newInfo.lastname}', birthdate = '${newInfo.birthdate}', gender = '${newInfo.gender}', country = '${newInfo.country}', city = '${newInfo.city}', address = '${newInfo.address}', student_type = '${newInfo.student_type}', telephone = '${newInfo.telephone}', personalpage = '${newInfo.personalpage}'  WHERE user_id = ${newInfo.user_id}`;

		connection.query(query, (error, result) => {
			console.info(result);

			if (error) {
				res.status(500).json({ message: 'Error updating credentials' });
			} else {
				res.status(200).json({ message: 'Credentials updated successfully' });
			}
		});

		await connection.end();
	} catch (error) {
		console.error(error);

		return res.sendStatus(500);
	}
});

router.post('/librarian/edit', async (req, res) => {
	const newInfo = req.body;
	newInfo.birthdate = new Date(newInfo.birthdate).toISOString().split('T')[0];
	try {
		const isBadReq = isMissingData(
			newInfo?.library_id,
			newInfo?.password,
			newInfo?.firstname,
			newInfo?.lastname,
			newInfo?.birthdate,
			newInfo?.gender,
			newInfo?.country,
			newInfo?.city,
			newInfo?.address,
			newInfo?.telephone,
			newInfo?.libraryname,
			newInfo?.libraryinfo,
			newInfo?.personalpage
		);
		if (isBadReq) {
			res.status(400).send('Bad Request');
			return;
		}

		const connection = await mysql.createConnection(DBconfig);

		const query = `UPDATE librarians SET password = '${newInfo.password}', firstname = '${newInfo.firstname}', lastname = '${newInfo.lastname}', birthdate = '${newInfo.birthdate}', gender = '${newInfo.gender}', country = '${newInfo.country}', city = '${newInfo.city}', address = '${newInfo.address}', telephone = '${newInfo.telephone}', libraryname = '${newInfo.libraryname}', libraryinfo = '${newInfo.libraryinfo}' WHERE library_id = ${newInfo.library_id}`;

		connection.query(query, (error, result) => {
			if (error) {
				res.status(500).json({ message: 'Error updating credentials' });
			} else {
				res.status(200).json({ message: 'Credentials updated successfully' });
			}
		});

		await connection.end();
	} catch (error) {
		console.error(error);

		return res.sendStatus(500);
	}
});

router.post('/student/signin', async (req, res) => {
	const credentials = req.body;
	try {
		const isBadReq = isMissingData(
			credentials,
			credentials?.username,
			credentials?.password
		);

		if (isBadReq) {
			res.status(400).send('Bad Request');
			return;
		}

		const connection = await mysql.createConnection(DBconfig);

		const query = `SELECT username,user_id,lat,lon FROM students WHERE username = '${credentials.username}' AND password = '${credentials.password}' `;

		console.info(query);
		const result = connection.query(query, (error, result) => {
			if (error) {
				console.info(error);
				res.status(500).json({ message: 'Error signing in' });
			} else {
				if (result.length > 0) {
					res.status(200).json({
						message: 'Signed in successfully',
						user_id: result[0].user_id,
						lat: result[0].lat,
						lon: result[0].lon,
					});
				} else {
					res.status(401).json({ message: 'Wrong credentials' });
				}
			}
		});

		await connection.end();
	} catch (error) {
		console.error(error);
		return res.sendStatus(500);
	}
});

router.post('/librarian/signin', async (req, res) => {
	const credentials = req.body;
	try {
		const isBadReq = isMissingData(
			credentials,
			credentials?.username,
			credentials?.password
		);

		if (isBadReq) {
			res.status(400).send('Bad Request');
			return;
		}

		const connection = await mysql.createConnection(DBconfig);

		const query = `SELECT username,library_id FROM librarians WHERE username = '${credentials.username}' AND password = '${credentials.password}' `;

		console.info(query);
		const result = connection.query(query, (error, result) => {
			if (error) {
				console.info(error);
				res.status(500).json({ message: 'Error signing in' });
			} else {
				if (result.length > 0) {
					res.status(200).json({
						message: 'Signed in successfully',
						library_id: result[0].library_id,
					});
				} else {
					res.status(401).json({ message: 'Wrong credentials' });
				}
			}
		});

		await connection.end();
	} catch (error) {
		console.error(error);
		return res.sendStatus(500);
	}
});

router.post('/loggedStudent', async (req, res) => {
	const username = req.body.username;

	try {
		const isBadReq = isMissingData(username);
		if (isBadReq) {
			res.status(400).send('Bad Request');
			return;
		}

		const connection = await mysql.createConnection(DBconfig);

		const query = `SELECT * FROM students WHERE username = '${username}'`;

		connection.query(query, (error, result) => {
			if (error) {
				console.info(error);
				res.status(500).json({ message: 'Error getting logged user' });
			} else {
				res.status(200).json(result);
			}
		});
	} catch (error) {
		console.error(error);
		return res.sendStatus(500);
	}
});
router.post('/loggedLibrarian', async (req, res) => {
	const username = req.body.username;

	try {
		const isBadReq = isMissingData(username);

		if (isBadReq) {
			res.status(400).send('Bad Request');
			return;
		}

		const connection = await mysql.createConnection(DBconfig);

		const query = `SELECT * FROM librarians WHERE username = '${username}'`;

		console.info(query);

		connection.query(query, (error, result) => {
			if (error) {
				console.info(error);
				res.status(500).json({ message: 'Error getting logged user' });
			} else {
				res.status(200).json(result);
			}
		});
	} catch (error) {
		console.error(error);
		return res.sendStatus(500);
	}
});

export default router;
