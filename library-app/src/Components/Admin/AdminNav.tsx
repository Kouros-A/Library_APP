/* eslint-disable indent */
import React from 'react';
import { Container, Navbar, Nav } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { SStorage, SStorageKey } from '../../Modules/StorageMgr';

export default function AdminNav(): JSX.Element {

    const history = useNavigate();
    return (
        <Navbar bg="dark" variant="dark">
            <Container>
                <Navbar.Brand href="#">Library App</Navbar.Brand>
                <Nav className="me-auto">
                    <Nav.Link title="Show Users" onClick={() => { history('/admin/users'); }}>Show User</Nav.Link>
                    <Nav.Link onClick={() => { SStorage.clear(SStorageKey.UserType); SStorage.clear(SStorageKey.Username); SStorage.clear(SStorageKey.Login); history('/'); }}>Sign Out</Nav.Link>
                </Nav>
            </Container>

        </Navbar>
    );
}