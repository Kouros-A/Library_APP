
/* eslint-disable indent */
import React, { Fragment } from 'react';
import StudentNavBar from './StudentNavBar';
import MainLibraryPage from '../MainLibraryPage';

export default function StudentInterface(): JSX.Element {




    return (
        <Fragment>
            <StudentNavBar />
            <MainLibraryPage />
        </Fragment>
    );
}