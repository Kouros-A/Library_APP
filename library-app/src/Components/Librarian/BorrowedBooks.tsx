/* eslint-disable indent */

import React, { useState, Fragment, useContext, useEffect } from 'react';
import { Button, Col, Container, Dropdown, DropdownButton, Form, Modal, Row, FormGroup, FormControl, Table } from 'react-bootstrap';
import { useServer } from '../../Modules/Server';
import { nanoid } from 'nanoid';
import { BookBorrowedOrReturned } from '../../Modules/ServerTypes';
import { SStorage, SStorageKey } from '../../Modules/StorageMgr';




export default function BorrowedBooks(): JSX.Element {

    const { getReturnedOrBorrowedBooks } = useServer();

    const [data, setData] = useState([] as BookBorrowedOrReturned[]);



    useEffect(() => {
        let isMounted = true;
        const userType = SStorage.get(SStorageKey.UserType);
        const userId = SStorage.get(SStorageKey.UserID);

        if (userType === 'librarian') {
            if (userId !== null)
                getReturnedOrBorrowedBooks({ librarianId: userId as number }, (data) => {
                    if (isMounted) {
                        setData(data);
                    }
                });
        } else {
            console.log('You are not a librarian');
        }
        return function cleanup() { isMounted = false; };

    }, []);


    const renderCells = (rowData: BookBorrowedOrReturned): JSX.Element[] => {
        const elements: JSX.Element[] = [];

        elements.push(<td key={nanoid()}>{rowData.user_id}</td>);
        elements.push(<td key={nanoid()}>{rowData.username}</td>);
        elements.push(<td key={nanoid()}>{rowData.isbn}</td>);
        elements.push(<td key={nanoid()}>{rowData.title}</td>);
        elements.push(<td key={nanoid()}>{rowData.status}</td>);




        return elements;
    };

    const renderRows = (): JSX.Element[] => {
        const elements: JSX.Element[] = [];
        data.forEach((rowData, index) => {
            elements.push(<tr key={index}>{renderCells(data[index])}</tr>);
        });
        return elements;
    };

    return (
        <Container>


            <Table bordered striped hover responsive>
                <thead>
                    <tr>
                        <th key={nanoid()} style={{ textAlign: 'center', width: 0 }}>User Id</th>
                        <th key={nanoid()} style={{ textAlign: 'center', width: 0 }}>Username</th>
                        <th key={nanoid()} style={{ textAlign: 'center', width: 0 }}>ISBN</th>
                        <th key={nanoid()} style={{ textAlign: 'center', width: 0 }}>Title</th>
                        <th key={nanoid()} style={{ textAlign: 'center', width: 0 }}>Status</th>


                    </tr>

                </thead>
                <tbody>
                    {renderRows()}
                </tbody>
            </Table>


        </Container>
    );
}