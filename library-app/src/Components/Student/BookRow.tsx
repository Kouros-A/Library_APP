/* eslint-disable indent */

import React from 'react';
import { Button } from 'react-bootstrap';
import { BooksTableData } from '../../Modules/ServerTypes';
import { nanoid } from 'nanoid';
import MenuBookIcon from '@mui/icons-material/MenuBook';

interface BookRowProps {
    data: BooksTableData
    setEditingBook: (bookData: BooksTableData) => void;
}
export const BookRow = ({ data, setEditingBook }: BookRowProps): JSX.Element => {




    const handleEditButton = () => setEditingBook(data);

    const renderCells = (): JSX.Element[] => {

        const elements: JSX.Element[] = [];
        elements.push(<td key={nanoid()}><Button variant='outline-info' size='sm' onClick={() => handleEditButton()}><MenuBookIcon /></Button></td>);
        elements.push(<td key={nanoid()}>{data.isbn}</td>);
        elements.push(<td key={nanoid()}>{data.title}</td>);
        elements.push(<td key={nanoid()}>{data.authors}</td>);
        elements.push(<td key={nanoid()}>{data.genre}</td>);
        elements.push(<td key={nanoid()}>{data.pages}</td>);
        elements.push(<td key={nanoid()}>{data.publicationyear}</td>);
        elements.push(<td key={nanoid()}>{data.url}</td>);
        elements.push(<td key={nanoid()}>{data.photo}</td>);


        return elements;
    };

    return (
        <tr>
            {renderCells()}
        </tr>

    );
};