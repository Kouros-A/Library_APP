/* eslint-disable indent */
import React, { Fragment } from 'react';
import { Container, Navbar, Nav } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { SStorage, SStorageKey } from '../../Modules/StorageMgr';
export default function LibrarianNavBar(): JSX.Element {

    const history = useNavigate();
    return (
        <Fragment>
            <Navbar bg="dark" variant="dark">
                <Container>
                    <Navbar.Brand href="#">Librarian</Navbar.Brand>
                    <Nav className="me-auto">
                        <Nav.Link title="Edit User" onClick={() => { history('/Librarian/EditProfile'); }}>Edit Librarian</Nav.Link>
                        <Nav.Link onClick={() => { history('/Librarian/AddBook'); }}>Add Book</Nav.Link>
                        <Nav.Link onClick={() => { history('/Librarian/AddAvailability'); }}>Change Availability</Nav.Link>
                        <Nav.Link onClick={() => { history('/Librarian/BorrowedBooks'); }}>Borrowed Books</Nav.Link>
                        <Nav.Link onClick={() => { history('/Librarian/RequestedBooks'); }}>Requested Books</Nav.Link>
                        <Nav.Link onClick={() => { SStorage.clear(SStorageKey.UserType); SStorage.clear(SStorageKey.Username); SStorage.clear(SStorageKey.Login); SStorage.clear(SStorageKey.UserID); history('/'); }}>Sign Out</Nav.Link>

                    </Nav>
                </Container>

            </Navbar>
        </Fragment>

    );
}