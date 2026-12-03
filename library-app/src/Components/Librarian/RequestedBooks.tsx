
/* eslint-disable indent */
import React, { useState, Fragment, useContext, useEffect } from 'react';
import { Button, Col, Container, Dropdown, DropdownButton, Form, Modal, Row, FormGroup, FormControl, Table } from 'react-bootstrap';
import { useServer } from '../../Modules/Server';
import { nanoid } from 'nanoid';
import { RequestedBooksType } from '../../Modules/ServerTypes';
import { SStorage, SStorageKey } from '../../Modules/StorageMgr';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';




export default function RequestedBooks(): JSX.Element {

    const { getRequestedBooks, postApproveRequest } = useServer();

    const [data, setData] = useState([] as RequestedBooksType[]);
    const [completed, setCompleted] = useState(false);




    useEffect(() => {
        let isMounted = true;
        const userType = SStorage.get(SStorageKey.UserType);
        const userId = SStorage.get(SStorageKey.UserID);

        if (userType === 'librarian') {
            if (userId !== null)
                getRequestedBooks({ id: userId as number }, (data) => {
                    if (isMounted) {
                        setData(data);
                    }
                });
        } else {
            console.log('You are not a librarian');
        }
        return function cleanup() { isMounted = false; };

    }, [completed]);


    const renderCells = (rowData: RequestedBooksType): JSX.Element[] => {
        const elements: JSX.Element[] = [];

        elements.push(<td style={{ textAlign: 'center' }} key={nanoid()}>{rowData.borrowing_id}</td>);
        elements.push(<td style={{ textAlign: 'center' }} key={nanoid()}>{rowData.user_id}</td>);
        elements.push(<td style={{ textAlign: 'center' }} key={nanoid()}>{rowData.username}</td>);
        elements.push(<td style={{ textAlign: 'center' }} key={nanoid()}>{rowData.isbn}</td>);
        elements.push(<td style={{ textAlign: 'center' }} key={nanoid()}>{rowData.title}</td>);
        elements.push(<td style={{ textAlign: 'center' }} key={nanoid()}>{rowData.available}</td>);
        elements.push(<td style={{ textAlign: 'center' }} key={nanoid()}>
            <Button style={{ width: '50%', color: 'white', backgroundColor: 'green' }} onClick={() => {
                postApproveRequest({ id: rowData.borrowing_id }, (res) => {
                    setCompleted(true);
                });
            }} > <CheckCircleIcon /></Button>
        </td >);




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
                        <th key={nanoid()} style={{ textAlign: 'center', width: 0 }}>Borrowing Id</th>
                        <th key={nanoid()} style={{ textAlign: 'center', width: 0 }}>User Id</th>
                        <th key={nanoid()} style={{ textAlign: 'center', width: 0 }}>Username</th>
                        <th key={nanoid()} style={{ textAlign: 'center', width: 0 }}>ISBN</th>
                        <th key={nanoid()} style={{ textAlign: 'center', width: 0 }}>Title</th>
                        <th key={nanoid()} style={{ textAlign: 'center', width: 0 }}>Available</th>
                        <th key={nanoid()} style={{ textAlign: 'center', width: 0 }}>Approve Request</th>



                    </tr>

                </thead>
                <tbody>
                    {renderRows()}
                </tbody>
            </Table>


        </Container>
    );
}