/* eslint-disable indent */
import React, { useState, Fragment, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminMainPage from './AdminMainPage';
import AdminNav from './AdminNav';
export default function LibrarianInterface(): JSX.Element {

    return (
        <Fragment>
            <AdminNav />
            <AdminMainPage />

        </Fragment>

    );
}