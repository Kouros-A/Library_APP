/* eslint-disable indent */

import React, { Fragment } from 'react';
import { Container } from 'react-bootstrap';

export default function MainLibraryPage(): JSX.Element {
    return (
        <Fragment>
            <Container className="guest-card">
                <a href="https://www.uoc.gr">
                    UOC Site
                </a>
                <br></br>
                <a href="http://www.tuc.gr/">
                    TUC Site
                </a>
                <br></br>

                <a href="http://www.helmepa.gr/">
                    HELMEPA Site
                </a>
                <br></br>

                <a href="http://www.abebooks.gr/">
                    Other book Sites
                </a>
                <br></br>

            </Container>
        </Fragment>);
}