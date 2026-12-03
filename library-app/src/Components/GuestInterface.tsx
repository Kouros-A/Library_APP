/* eslint-disable indent */
import React, { Fragment } from 'react';
import { Container, Navbar, Nav } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import '../scss/components/_guestinterface.scss';
import MainLibraryPage from './MainLibraryPage';
import AdminUsers from './Admin/AdminUsers';

export default function GuestInterface(): JSX.Element {

    const history = useNavigate();

    return (

        <Fragment>
            <Navbar bg="dark" variant="dark"  >
                <Container>
                    <Navbar.Brand href="#">Library</Navbar.Brand>
                    <Nav className="me-auto">
                        <Nav.Link onClick={() => { history('/Register'); }}>Register</Nav.Link>
                        <Nav.Link onClick={() => { history('/Signin'); }}>Sign In</Nav.Link>
                        <Nav.Link onClick={() => { history('/BookList'); }}>Book List</Nav.Link>
                    </Nav>
                </Container>
            </Navbar>
            <Container>
                <MainLibraryPage />
            </Container>
            <footer>

                <Container>
                    <AdminUsers isAdmin={false} />
                    <p>© 2023 Library App</p>
                </Container>
            </footer>



        </Fragment>

    );
}

