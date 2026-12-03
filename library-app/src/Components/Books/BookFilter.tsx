/* eslint-disable indent */
import React, { useState } from 'react';
import { Form, Container, Row, Col } from 'react-bootstrap';



export interface BookFilter {

    isbn?: number,
    title: string,
    authors: string,
    genre: string,
    pages?: number,
    publicationyear?: number,
    url: string,
    photo: string,

}
export const EMPTY_BOOK_FILTER: BookFilter = {
    isbn: undefined,
    title: '',
    authors: '',
    genre: 'All',
    pages: undefined,
    publicationyear: undefined,
    url: '',
    photo: '',

};
interface BookFilterProps {
    filter: BookFilter;
    setFilter: (val: BookFilter) => void;
}

export const BookFilter = ({ filter, setFilter }: BookFilterProps): JSX.Element => {
    const [isbn, setIsbn] = useState(filter.isbn);
    const [title, setTitle] = useState(filter.title);
    const [authors, setAuthors] = useState(filter.authors);
    const [genre, setGenre] = useState(filter.genre);
    const [pages, setPages] = useState(filter.pages);
    const [publicationyear, setPublicationyear] = useState(filter.publicationyear);
    const [url, setUrl] = useState(filter.url);
    const [photo, setPhoto] = useState(filter.photo);

    const handleClear = () => {
        setIsbn(EMPTY_BOOK_FILTER.isbn);
        setTitle(EMPTY_BOOK_FILTER.title);
        setAuthors(EMPTY_BOOK_FILTER.authors);
        setGenre(EMPTY_BOOK_FILTER.genre);
        setPages(EMPTY_BOOK_FILTER.pages);
        setPublicationyear(EMPTY_BOOK_FILTER.publicationyear);
        setUrl(EMPTY_BOOK_FILTER.url);
        setPhoto(EMPTY_BOOK_FILTER.photo);
    };

    const handleSearch = () => {
        const newFilter: BookFilter = {
            isbn: isbn,
            title: title,
            authors: authors,
            genre: genre,
            pages: pages,
            publicationyear: publicationyear,
            url: url,
            photo: photo,
        };
        setFilter(newFilter);
    };

    return (
        <Container>
            <Row>
                <Col>
                    <Form.Label> Isbn</Form.Label>
                    <Form.Control size='sm' value={isbn} onChange={(e) => {
                        setIsbn(parseInt(e.target.value));
                    }} />

                </Col>
                <Col>
                    <Form.Label> Title</Form.Label>
                    <Form.Control size='sm' value={title} onChange={(e) => {
                        setTitle(e.target.value);
                    }}
                    />
                </Col>
                <Col>
                    <Form.Label> Authors</Form.Label>
                    <Form.Control size='sm' value={authors} onChange={(e) => {
                        setAuthors(e.target.value);
                    }}
                    />
                </Col>
                <Col>
                    <Form.Label>Genre</Form.Label>
                    <Form.Select size='sm' value={genre} onChange={(e) => {
                        setGenre(e.target.value);
                    }}
                    >
                        <option value="">All</option>
                        <option value="Romance">Romance</option>
                        <option value="Novel">Novel</option>
                        <option value="Fantasy">Fantasy</option>
                        <option value="Sports">Sports</option>
                        <option value="Adventure">Adventure</option>
                    </Form.Select>
                </Col>
                <Col>
                    <Form.Label> Pages</Form.Label>
                    <Form.Control size='sm' value={pages} onChange={(e) => {
                        setAuthors(e.target.value);
                    }}
                    />
                </Col>
                <Col>
                    <Form.Label> Publication Year</Form.Label>
                    <Form.Control size='sm' value={publicationyear} onChange={(e) => {
                        setAuthors(e.target.value);
                    }}
                    />
                </Col>
                <Col>
                    <Form.Label> Url</Form.Label>
                    <Form.Control size='sm' value={url} onChange={(e) => {
                        setAuthors(e.target.value);
                    }}
                    />
                </Col>
                <Col>
                    <Form.Label> Photo</Form.Label>
                    <Form.Control size='sm' value={photo} onChange={(e) => {
                        setAuthors(e.target.value);
                    }}
                    />
                </Col>
            </Row>


        </Container>
    );
};

