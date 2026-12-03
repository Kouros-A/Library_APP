/* eslint-disable indent */
import React, { useState, Fragment } from 'react';
import { Button, Container, Form } from 'react-bootstrap';
import { Formik } from 'formik';
import { BooksTableData } from '../Modules/ServerTypes';
import { useServer } from '../Modules/Server';
import '../scss/components/_addbook.scss';


export default function AddBook(): JSX.Element {

    const { postNewBook, postBookExists } = useServer();

    const [bookExists, setBookExists] = useState(false);

    const initialValues: BooksTableData = {
        isbn: '',
        title: '',
        authors: '',
        genre: '',
        pages: 0,
        publicationyear: 0,
        url: '',
        photo: '',
    };

    return (

        <Fragment>
            <Container className="book-card">
                <h1>Add a new book</h1>
                <Formik
                    initialValues={initialValues}
                    onSubmit={(values) => {

                        postBookExists({ isbn: values.isbn },
                            (response) => {
                                const { hasError } = response;
                                if (!hasError) {
                                    setBookExists(true);
                                } else {
                                    console.info('Error: ' + hasError);
                                }

                            });
                        if (bookExists)
                            return;
                        postNewBook(values, (response) => {
                            const { hasError } = response;
                            if (!hasError) {
                                console.info('Book added successfully');
                                return;
                            } else {
                                console.info('Error: ' + hasError);
                            }
                        });
                    }}
                >
                    {({
                        handleSubmit,
                        handleChange,
                        values,
                    }) => (
                        <Form noValidate onSubmit={handleSubmit}>
                            <Form.Group controlId="isbn">
                                <Form.Label>ISBN</Form.Label>
                                <Form.Control
                                    type="text"
                                    name="isbn"
                                    value={values.isbn}
                                    onChange={handleChange}
                                    placeholder="Enter ISBN"
                                />
                            </Form.Group>
                            <Form.Group controlId="title">
                                <Form.Label>Title</Form.Label>
                                <Form.Control
                                    type="text"
                                    name="title"
                                    value={values.title}
                                    onChange={handleChange}
                                    placeholder="Enter Title"
                                />
                            </Form.Group>
                            <Form.Group controlId="authors">
                                <Form.Label>Authors</Form.Label>
                                <Form.Control
                                    type="text"
                                    name="authors"
                                    value={values.authors}
                                    onChange={handleChange}
                                    placeholder="Enter Authors"
                                />
                            </Form.Group>
                            <Form.Group controlId="genre">
                                <Form.Label>Genre</Form.Label>
                                <Form.Select
                                    size='sm'
                                    value={values.genre}
                                    onChange={handleChange}
                                >
                                    <option value="">All</option>
                                    <option value="Romance">Romance</option>
                                    <option value="Novel">Novel</option>
                                    <option value="Fantasy">Fantasy</option>
                                    <option value="Sports">Sports</option>
                                    <option value="Adventure">Adventure</option>
                                </Form.Select>
                            </Form.Group>
                            <Form.Group controlId="pages">
                                <Form.Label>Pages</Form.Label>
                                <Form.Control
                                    type="number"
                                    name="pages"
                                    value={values.pages}
                                    onChange={handleChange}
                                    placeholder="Enter Pages"
                                />
                            </Form.Group>
                            <Form.Group controlId="publicationyear">
                                <Form.Label>Publication Year</Form.Label>
                                <Form.Control
                                    type='number'
                                    name="publicationyear"
                                    value={values.publicationyear}
                                    onChange={handleChange}
                                    placeholder="Enter Publication Year"
                                />
                            </Form.Group>
                            <Form.Group controlId="url">
                                <Form.Label>URL</Form.Label>
                                <Form.Control
                                    type="text"
                                    name="url"
                                    value={values.url}
                                    onChange={handleChange}
                                    placeholder="Enter URL"
                                />
                            </Form.Group>
                            <Form.Group controlId="photo">
                                <Form.Label>Photo</Form.Label>
                                <Form.Control
                                    type="text"
                                    name="photo"
                                    value={values.photo}
                                    onChange={handleChange}
                                    placeholder="Enter Photo"
                                />
                            </Form.Group>
                            <Button className="button" type="submit">Submit</Button>
                        </Form>
                    )

                    }

                </Formik>
            </Container>
        </Fragment>

    );
}