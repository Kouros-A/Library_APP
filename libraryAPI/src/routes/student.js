import express from 'express';
import mysql from 'mysql2';
import { isMissingData } from '../modules/common.js';
import resStatus from '../modules/resStatus.js';
import { getErrorJsonResponse } from '../modules/common.js';
import { DBconfig } from '../modules/common.js';

const router = express.Router();

router.post('/signup', async (req, res) => {
	try {
		const user = req.body;
		const isBadReq = isMissingData(
			user,
			user?.username,
			user?.email,
			user?.password,
			user?.firstname,
			user?.lastname,
			user?.birthdate,
			user?.gender,
			user?.country,
			user?.city,
			user?.address,
			user?.student_type,
			user?.student_id,
			user?.student_id_from_date,
			user?.student_id_to_date,
			user?.university,
			user?.department,
			user?.lat,
			user?.lon,
			user?.telephone,
			user?.personalpage
		);
		if (isBadReq) return res.sendStatus(resStatus.BAD_REQUEST);
		const connection = await mysql.createConnection(DBconfig);

		const query = `INSERT INTO students (username,email,password,firstname,lastname,birthdate,gender,country,city,
            address,student_type,student_id,student_id_from_date,student_id_to_date,university,department,lat,lon,telephone,personalpage)
            VALUES ('${user.username}','${user.email}','${user.password}','${user.firstname}','${user.lastname}','${user.birthdate}','${user.gender}','${user.country}','${user.city}',
                '${user.address}','${user.student_type}','${user.student_id}','${user.student_id_from_date}','${user.student_id_to_date}','${user.university}','${user.department}','${user.lat}','${user.lon}','${user.telephone}','${user.personalpage}')`;

		connection.query(query, (error, result) => {
			if (error) {
				console.log(error);
			} else {
				console.info(result);
			}
		});
		await connection.end();
	} catch (error) {
		console.error(error);
		return res.sendStatus(resStatus.INTERNAL_SERVER_ERROR);
	}
});

export default router;
