/* eslint-disable indent */

import React, { Fragment } from 'react';
import { Table } from 'react-bootstrap';
import { BooksTableData } from '../../Modules/ServerTypes';
import { nanoid } from 'nanoid';
import { BookRow } from './BookRow';

interface BookTableProps {
    data: BooksTableData[];
    setEditingBook: (bookData: BooksTableData | null) => void;
}
export default function BookList({ data, setEditingBook }: BookTableProps): JSX.Element {



    const renderRows = (): JSX.Element[] => {


        const elements: JSX.Element[] = [];


        data.forEach((rowData, index) => {
            elements.push(<BookRow key={index} data={rowData} setEditingBook={setEditingBook} />);
        });


        return elements;

    };





    return (
        <Fragment>




            <Table bordered striped hover responsive >
                <thead>
                    <tr>

                        <th key={nanoid()} style={{ textAlign: 'center', width: 0 }} >Borrow</th>
                        <th key={nanoid()} style={{ textAlign: 'center', width: 0 }} >Isbn</th>
                        <th key={nanoid()} style={{ textAlign: 'center' }} >Title</th>
                        <th key={nanoid()} style={{ textAlign: 'center' }} >Authors</th>
                        <th key={nanoid()} style={{ textAlign: 'center' }}  >Genre</th>
                        <th key={nanoid()} style={{ textAlign: 'center' }} >Pages</th>
                        <th key={nanoid()} style={{ textAlign: 'center', width: 0 }} >Publication Year</th>
                        <th key={nanoid()} style={{ textAlign: 'center' }} >URL</th>
                        <th key={nanoid()} style={{ textAlign: 'center', width: 0 }} >Photo</th>
                    </tr>
                </thead>
                <tbody>
                    {renderRows()}
                </tbody>
            </Table>




        </Fragment >
    );
}
