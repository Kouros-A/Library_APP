

/* eslint-disable indent */
import React from 'react';
import { Container, Navbar, Nav } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { SStorage, SStorageKey } from '../../Modules/StorageMgr';

export default function StudentNavBar(hidden): JSX.Element {

    const history = useNavigate();



    return (
        <Navbar bg="dark" variant="dark" style={{ display: hidden }}>
            <Container>
                <Navbar.Brand href="#">Student</Navbar.Brand>
                <Nav className="me-auto">
                    <Nav.Link onClick={() => { history('/Student/EditProfile'); }}>Edit User</Nav.Link>
                    <Nav.Link onClick={() => { history('/Student/BookList'); }}>Books </Nav.Link>
                    <Nav.Link onClick={() => { SStorage.clear(SStorageKey.UserID); SStorage.clear(SStorageKey.UserType); SStorage.clear(SStorageKey.Username); SStorage.clear(SStorageKey.Login); history('/'); }}>Sign Out</Nav.Link>
                    <Nav.Link onClick={() => { history('/Student/Borrowings'); }}>Borrowings</Nav.Link>



                </Nav>
            </Container>

        </Navbar>
    );
}