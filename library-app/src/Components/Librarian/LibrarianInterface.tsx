
/* eslint-disable indent */
import React, { Fragment } from 'react';
import LibrarianNavBar from './LibrarianNavBar';
import '../../scss/components/_librarianinterface.scss';
import MainLibraryPage from '../MainLibraryPage';

export default function LibrarianInterface(): JSX.Element {

    return (
        <Fragment>
            <LibrarianNavBar />
            <MainLibraryPage />

        </Fragment>

    );
}