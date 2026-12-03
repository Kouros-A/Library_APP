/* eslint-disable indent */
import React, { useState, Fragment, useEffect } from 'react';
import { Table, Form } from 'react-bootstrap';
import { useServer } from '../../Modules/Server';
import { BooksTableData } from '../../Modules/ServerTypes';
import { nanoid } from 'nanoid';

export default function BookList(): JSX.Element {


  const [books, setBooks] = useState([] as BooksTableData[]);

  const [genre, setGenre] = useState('All');

  const { getBooks } = useServer();

  useEffect(() => {

    let isMounted = true;

    getBooks((info) => {
      if (isMounted) {
        setBooks(info);
      }
    });

    return function cleanup() { isMounted = false; };

  }, []);

  const renderCells = (book: BooksTableData): JSX.Element[] => {

    const elements: JSX.Element[] = [];
    elements.push(<td key={nanoid()}>{book.isbn}</td>);
    elements.push(<td key={nanoid()}>{book.title}</td>);
    elements.push(<td key={nanoid()}>{book.authors}</td>);
    elements.push(<td key={nanoid()}>{book.genre}</td>);
    elements.push(<td key={nanoid()}>{book.pages}</td>);
    elements.push(<td key={nanoid()}>{book.publicationyear}</td>);
    elements.push(<td key={nanoid()}>{book.url}</td>);
    elements.push(<td key={nanoid()}>{book.photo}</td>);


    return elements;
  };

  const renderRows = (genre): JSX.Element[] => {
    let filtered = books;
    const elements: JSX.Element[] = [];
    if (genre !== 'All') filtered = books.filter(book => book.genre === genre);
    else filtered = books;
    filtered.forEach((rowData, index) => {
      elements.push(<tr key={index}>{renderCells(filtered[index])}</tr>);
    });

    return elements;

  };



  return (
    <Fragment>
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
      <Table bordered striped hover responsive >
        <thead>
          <tr>
            <th key={nanoid()} style={{ textAlign: 'center', width: 0 }} >Isbn:</th>
            <th key={nanoid()} style={{ textAlign: 'center' }} >Title:</th>
            <th key={nanoid()} style={{ textAlign: 'center' }} >Authors:</th>
            <th key={nanoid()} style={{ textAlign: 'center' }}  >Genre:</th>
            <th key={nanoid()} style={{ textAlign: 'center' }} >Pages:</th>
            <th key={nanoid()} style={{ textAlign: 'center', width: 0 }} >Publication Year:</th>
            <th key={nanoid()} style={{ textAlign: 'center' }} >URL:</th>
            <th key={nanoid()} style={{ textAlign: 'center', width: 0 }} >Photo:</th>
          </tr>
        </thead>
        <tbody>
          {renderRows(genre)}
        </tbody>
      </Table>



    </Fragment>
  );
}
