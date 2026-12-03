/* eslint-disable indent */

import React, { useState, useEffect } from 'react';
import { Button, Table } from 'react-bootstrap';
import { useServer } from '../../Modules/Server';
import { StudentData, LibrarianData } from '../../Modules/ServerTypes';
import { nanoid } from 'nanoid';

interface AdminUsersProps {
  isAdmin: boolean;
}
export default function AdminUsers(props: AdminUsersProps): JSX.Element {

  const { getStudents, getLibrarians, deleteUser } = useServer();

  const [students, setStudents] = useState([] as StudentData[]);

  const [librarians, setLibrarians] = useState([] as LibrarianData[]);

  useEffect(() => {

    let isMounted = true;

    getStudents((info) => {
      if (isMounted) {
        setStudents(info);
      }
    });

    return function cleanup() { isMounted = false; };

  }, []);

  useEffect(() => {

    let isMounted = true;

    getLibrarians((info) => {
      if (isMounted) {
        setLibrarians(info);
      }
    });

    return function cleanup() { isMounted = false; };

  }, []);

  const renderStudents = (student: StudentData): JSX.Element[] => {

    const elements: JSX.Element[] = [];

    elements.push(<td key={nanoid()}>{student.user_id}</td>);
    elements.push(<td key={nanoid()}>{student.username}</td>);
    elements.push(<td key={nanoid()}>{student.lastname}</td>);
    if (props.isAdmin) {
      elements.push(<td key={nanoid()}>
        <Button onClick={() => {
          deleteUser({ user_id: student.user_id, userType: 'student' }, (res) => {
            console.log(res);
          });
        }}>
          Delete
        </Button>

      </td>);
    }


    return elements;


  };

  const renderLibrarians = (librarian: LibrarianData): JSX.Element[] => {

    const elements: JSX.Element[] = [];


    elements.push(<td key={nanoid()}>{librarian.library_id}</td>);
    elements.push(<td key={nanoid()}>{librarian.username}</td>);
    elements.push(<td key={nanoid()}>{librarian.lastname}</td>);

    if (props.isAdmin) {
      elements.push(<td key={nanoid()}>
        <Button onClick={() => {
          deleteUser({ user_id: librarian.library_id, userType: 'librarian' }, (res) => {
            console.log(res);
          });
        }}>
          Delete
        </Button>

      </td>);
    }

    return elements;


  };

  const renderRows = (): JSX.Element[] => {
    const elements: JSX.Element[] = [];

    students.forEach((rowData, index) => {
      elements.push(<tr style={{ textAlign: 'center' }} key={nanoid()}>{renderStudents(students[index])}</tr>);
    });

    librarians.forEach((rowData, index) => {
      elements.push(<tr style={{ textAlign: 'center' }} key={nanoid()}>{renderLibrarians(librarians[index])}</tr>);
    });

    return elements;

  };
  return (

    <Table bordered striped hover responsive>
      <thead>
        <tr>
          <th key={nanoid()} style={{ textAlign: 'center', width: 0 }}>Ids</th>
          <th key={nanoid()} style={{ textAlign: 'center', width: 0 }}>Username</th>
          <th key={nanoid()} style={{ textAlign: 'center', width: 0 }}>Last Name</th>
          {props.isAdmin ?
            <th key={nanoid()} style={{ textAlign: 'center', width: 0 }}>Delete User</th>
            : null}

        </tr>

      </thead>
      <tbody>
        {renderRows()}
      </tbody>
    </Table>
  );

}

