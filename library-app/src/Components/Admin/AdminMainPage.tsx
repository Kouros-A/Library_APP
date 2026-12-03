/* eslint-disable indent */

import React, { useState, Fragment } from 'react';
import { Container } from 'react-bootstrap';
import { MyChart } from '../MyChart';
import { useServer } from '../../Modules/Server';
import { DEFAULT_STATS } from '../../Modules/Contexts';
import { StatsType } from '../../Modules/ServerTypes';


export default function AdminMainPage(): JSX.Element {

    const { getBooksByGenre, getBooksByLibrary, getStudentsByType, getLibraryNamesWithId } = useServer();

    const [BooksByGenreData, setBooksByGenreData] = useState(DEFAULT_STATS);
    const [BooksByLibraryData, setBooksByLibraryData] = useState(DEFAULT_STATS);
    const [StudentsByType, setStudentsByType] = useState(DEFAULT_STATS);

    React.useEffect(() => {


        getStudentsByType((data) => {
            if (data !== undefined) {
                const newData: StatsType[] = [];
                for (let i = 0; i < data.length; i++) {
                    newData.push({ name: data[i].student_type, value: data[i].count });
                }
                setStudentsByType(newData);
                console.info(data);
            }
        });
        getBooksByGenre((data) => {
            if (data !== undefined) {
                const newData: StatsType[] = [];
                for (let i = 0; i < data.length; i++) {
                    newData.push({ name: data[i].genre, value: data[i].count });
                }
                setBooksByGenreData(newData);
                console.info(data);
            }
        });
        getBooksByLibrary((data) => {
            if (data !== undefined) {
                const ids = data.map((object) => object.library_id);
                getLibraryNamesWithId(ids, (data2) => {
                    if (data2 !== undefined) {
                        const newData: StatsType[] = [];
                        for (let i = 0; i < data.length; i++) {
                            newData.push({ name: data2[i].username, value: data[i].count });
                        }
                        setBooksByLibraryData(newData);
                    }
                });

            }
        });

    }, []);



    return (
        <Fragment>
            <Container>
                <MyChart show={true} data={BooksByLibraryData} />
                <MyChart show={true} data={BooksByGenreData} />
                <MyChart show={true} data={StudentsByType} />


            </Container>
        </Fragment>
    );
}