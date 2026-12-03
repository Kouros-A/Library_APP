import express from 'express';
import { isMissingData } from '../modules/common.js';
import mysql from 'mysql2';
import { DBconfig } from '../modules/common.js';
import e from 'express';

const router = express.Router();


router.get('/students', async (req, res) => {

    try {
        const connection = await mysql.createConnection(DBconfig);

        const query = `SELECT * FROM students`;

        connection.query(query, (error, result) => {
            if (error) {
                res.status(500).json({ message: 'Error getting students' });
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
router.get('/librarians', async (req, res) => {

    try {
        const connection = await mysql.createConnection(DBconfig);

        const query = `SELECT * FROM librarians`;

        connection.query(query, (error, result) => {
            if (error) {
                res.status(500).json({ message: 'Error getting librarians' });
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

router.delete('/deleteUser', async (req, res) => {
    try {

        const data = req.body;
        let query;
        if (data.userType === 'student') {
            query = `DELETE FROM students WHERE user_id = '${req.body.user_id}'`;
        } else {
            query = `DELETE FROM librarians WHERE library_id = '${req.body.user_id}'`;
        }

        const connection = await mysql.createConnection(DBconfig);
        console.info(data);
        console.info(query);
        connection.query(query, (error, result) => {
            if (error) {
                console.info(error);
                res.status(500).json({ message: 'Error deleting student' });
            } else {
                res.status(200).json(result);
            }
        })


    } catch (error) {
        console.error(error);
    }
});

router.post('signin', async (req, res) => {


});

router.delete('/librarians/delete', async (req, res) => {

    try {

        const connection = await mysql.createConnection(DBconfig);

        const query = `DELETE FROM librarians WHERE library_id = '${req.body.library_id}'`;

        connection.query(query, (error, result) => {
            if (error) {
                res.status(500).json({ message: 'Error deleting librarian' });
            } else {
                res.status(200).json(result);
            }
        })


    } catch (error) {
        console.error(error);
    }

});


export default router;