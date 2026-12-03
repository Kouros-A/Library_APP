/* eslint-disable indent */

import React, { useState, Fragment, useEffect } from 'react';
import { Table, Button } from 'react-bootstrap';
import { useServer } from '../../Modules/Server';
import { BookBorrowedOrSuccess } from '../../Modules/ServerTypes';
import { nanoid } from 'nanoid';
import { SStorage, SStorageKey } from '../../Modules/StorageMgr';
import { SendMessageModal } from '../SendReviewModal';
import StarBorderIcon from '@mui/icons-material/StarBorder';

export default function StudentBorrowings(): JSX.Element {


    const [data, setData] = useState([] as BookBorrowedOrSuccess[]);
    const [showReviewModal, setShowReviewModal] = useState(false);
    const [reviewMsg, setReviewMsg] = useState('');
    const [userID, setUserID] = useState(0);


    const { getSuccessORBorrowedWithUserId } = useServer();


    useEffect(() => {
        let isMounted = true;
        const userId = SStorage.get(SStorageKey.UserID);
        setUserID(userId as number);
        const userType = SStorage.get(SStorageKey.UserType);

        if (userType === 'student') {
            if (userId !== null)
                getSuccessORBorrowedWithUserId({ id: userId as number }, (data) => {
                    if (isMounted) {
                        setData(data);
                    }
                });
        } else {
            console.log('You are not a Student');
        }
        return function cleanup() { isMounted = false; };

    }, []);



    const renderCells = (borrow: BookBorrowedOrSuccess): JSX.Element[] => {

        const elements: JSX.Element[] = [];
        sessionStorage.setItem('isbn', borrow.isbn);
        const difference = new Date(borrow.todate).getTime() - new Date(borrow.fromdate).getTime();
        elements.push(<td key={nanoid()}>{borrow.title}</td>);
        elements.push(<td key={nanoid()}>{borrow.isbn}</td>);
        elements.push(<td key={nanoid()}>{borrow.libraryname}</td>);
        elements.push(<td key={nanoid()}>{borrow.fromdate}</td>);
        elements.push(<td key={nanoid()}>{borrow.todate}</td>);
        elements.push(<td key={nanoid()}>{difference / (1000 * 60 * 60 * 24)}</td>);
        elements.push(<td key={nanoid()}>{borrow.status}</td>);
        if (borrow.status === 'successEnd') {
            elements.push(<td key={nanoid()}>
                <Button
                    variant='info'
                    style={{ width: '95%', backgroundColor: '#f9a825', borderColor: '#f9a825' }}
                    onClick={() => setShowReviewModal(true)}
                ><StarBorderIcon /></Button>
            </td >);
        }
        else {
            elements.push(<td key={nanoid()}>
                <StarBorderIcon
                    style={{ width: '95%', borderColor: '#f9a825' }}
                />
            </td >);
        }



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
        <Fragment>


            <Table bordered striped hover responsive >
                <thead>
                    <tr>
                        <th key={nanoid()} style={{ textAlign: 'center', width: 0 }} >Title</th>
                        <th key={nanoid()} style={{ textAlign: 'center' }} >ISBN</th>
                        <th key={nanoid()} style={{ textAlign: 'center' }} >libraryname</th>
                        <th key={nanoid()} style={{ textAlign: 'center' }}  >fromdate</th>
                        <th key={nanoid()} style={{ textAlign: 'center' }} >todate</th>
                        <th key={nanoid()} style={{ textAlign: 'center' }} >RemainingDays</th>
                        <th key={nanoid()} style={{ textAlign: 'center', width: 0 }} >status</th>
                        <th key={nanoid()} style={{ textAlign: 'center', width: 0 }}>Review</th>
                    </tr>
                </thead>
                <tbody>
                    {renderRows()}
                </tbody>
            </Table>



            <SendMessageModal show={showReviewModal} onHide={() => { setShowReviewModal(false); }} msg={reviewMsg} setMsg={setReviewMsg} userID={userID} isbn={sessionStorage.getItem('isbn')} />

        </Fragment >
    );
}
