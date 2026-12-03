/* eslint-disable indent */

import React, { useState, Fragment, useEffect } from 'react';
import { Form, Container, Button } from 'react-bootstrap';
import { useServer } from '../../Modules/Server';
import { BooksTableData } from '../../Modules/ServerTypes';
import Slider from '@material-ui/core/Slider';
import BookList from './BookList';
import BookModal from './BookModal';


export default function BookTable(): JSX.Element {

    const [data, setData] = useState([] as BooksTableData[]);
    const [editingBook, setEditingBook] = useState(null as BooksTableData | null);
    const [isEditing, setIsEditing] = useState(false);

    const [genre, setGenre] = useState('All');
    const [title, setTitle] = useState('');
    const [authors, setAuthors] = useState('');
    const [pageNumberFilter, setPageNumberFilter] = useState([0, 1000]);
    const [toPublicationyear, setToPublicationyear] = useState('2024');
    const [fromPublicationyear, setFromPublicationyear] = useState('1');


    const { getBooksWithFilters } = useServer();




    const rangeSelector = (event, newValue) => {
        setPageNumberFilter(newValue);
        console.log(newValue);
    };

    useEffect(() => {
        if (editingBook) { setIsEditing(true); }
    }
        , [editingBook]);



    const handleSearch = (e) => {

        let isMounted = true;
        const filters = {
            genre: genre,
            title: title,
            authors: authors,
            numberOfPages: pageNumberFilter,
            fromPublicationYear: fromPublicationyear,
            toPublicationYear: toPublicationyear,
        };
        e.preventDefault();

        getBooksWithFilters(filters, (info) => {
            if (isMounted) {
                setData(info);
            }
        });

        return function cleanup() { isMounted = false; };

    };

    return (
        <Fragment>
            <Form onSubmit={handleSearch}>
                <Form.Group>
                    <Container >
                        <Form.Label>Genre</Form.Label>
                        <Form.Select size='sm' value={genre} onChange={(e) => {


                            setGenre(e.target.value);
                        }}
                        >
                            <option value="All">All</option>
                            <option value="Romance">Romance</option>
                            <option value="Novel">Novel</option>
                            <option value="Fantasy">Fantasy</option>
                            <option value="Sports">Sports</option>
                            <option value="Adventure">Adventure</option>
                        </Form.Select>
                    </Container>

                    <Container>

                        <Form.Label>Title</Form.Label>
                        <Form.Control type='text' value={title} onChange={(e) => {
                            setTitle(e.target.value);
                        }} />
                    </Container>
                    <Container >

                        <Form.Label>Author</Form.Label>
                        <Form.Control type='text' value={authors} onChange={(e) => {
                            setAuthors(e.target.value);
                        }} />
                    </Container>
                    <Container>

                        <Form.Label>Pages Number Range</Form.Label>
                        <Slider min={1} max={2000} valueLabelDisplay='auto' value={pageNumberFilter} onChange={rangeSelector} />
                    </Container>

                    <Container style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>

                        <Form.Label> From</Form.Label>
                        <Form.Control style={{ paddingRight: '50px' }} type='number' max={2024} maxLength={4} min={0} value={fromPublicationyear} onChange={(e) => {
                            setFromPublicationyear(e.target.value);
                        }} />

                        <Form.Label> To</Form.Label>
                        <Form.Control type='number' min={0} max={2024} maxLength={4} value={toPublicationyear} onChange={(e) => {

                            setToPublicationyear(e.target.value);
                        }} />

                    </Container>
                </Form.Group>

                <Button type="submit" >Search</Button>
            </Form>

            <BookList data={data} setEditingBook={setEditingBook} />
            <BookModal data={editingBook} show={isEditing} onHide={() => { setIsEditing(false); setEditingBook(null); }} />

        </Fragment>


    );
}