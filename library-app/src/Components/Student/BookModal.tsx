/* eslint-disable indent */

import React, { useState, Fragment, useContext } from 'react';
import { Table, Container, Modal } from 'react-bootstrap';
import { useServer } from '../../Modules/Server';
import { BooksTableData, AvailableLibrariesType } from '../../Modules/ServerTypes';
import { nanoid } from 'nanoid';
import { Context } from '../../Modules/Contexts';

interface BookModalProps {
    data: BooksTableData | null;
    show: boolean;
    onHide: () => void;

}

export default function BookModal({ data, show, onHide }: BookModalProps): JSX.Element | null {


    const { getLibrariesThatHaveAvailableBook, distanceMatrix } = useServer();
    const [librariesData, setLibrariesData] = useState([] as AvailableLibrariesType[]);
    const { currentLocation } = useContext(Context);

    React.useEffect(() => {

        let isMounted = true;
        if (data !== null) {
            getLibrariesThatHaveAvailableBook({ isbn: data.isbn }, (info) => {

                let destinations = '';

                info.forEach((library) => { destinations = destinations + (library.lat + ',' + library.lon + ';'); });


                destinations = destinations.slice(0, -1);
                distanceMatrix(currentLocation.lat + ',' + currentLocation.lon, destinations, (info) => {
                    const distances = info.data.distances[0];
                    let durations = info.data.durations[0];


                    distances.sort((a, b) => a - b);

                    durations.sort((a, b) => (a - b));

                    durations = durations.map((duration) => duration / 60);

                });
                setLibrariesData(info);
            });
        }
        return function cleanup() { isMounted = false; };
    }, [show]);

    const renderLibrariesCells = (data: AvailableLibrariesType): JSX.Element[] => {
        const elements: JSX.Element[] = [];

        elements.push(<td key={nanoid()} style={{ textAlign: 'center', width: 0 }}>{data.libraryname}</td>);
        elements.push(<td key={nanoid()} style={{ textAlign: 'center', width: 0 }}>{data.libraryinfo}</td>);
        elements.push(<td key={nanoid()} style={{ textAlign: 'center', width: 0 }}>{data.telephone}</td>);
        elements.push(<td key={nanoid()} style={{ textAlign: 'center', width: 0 }}>{data.personalpage}</td>);
        return elements;
    };

    const renderLibrariesRows = (): JSX.Element[] => {
        const elements: JSX.Element[] = [];
        librariesData.forEach((rowData, index) => {
            elements.push(<tr key={index}>{renderLibrariesCells(rowData)}</tr>);
        });

        return elements;
    };


    return (
        <Fragment>
            <Modal show={show} onHide={onHide} size='xl'>
                <Modal.Header closeButton>
                    <Modal.Title>Book Details</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Container>
                        <Table bordered striped hover responsive>
                            <thead>
                                <tr>
                                    <th key={nanoid()} style={{ textAlign: 'center', width: 0 }}>Library Name</th>
                                    <th key={nanoid()} style={{ textAlign: 'center', width: 0 }}>Library Info</th>
                                    <th key={nanoid()} style={{ textAlign: 'center', width: 0 }}>Telephone</th>
                                    <th key={nanoid()} style={{ textAlign: 'center', width: 0 }}>Personal Page</th>
                                </tr>

                            </thead>
                            <tbody>
                                {renderLibrariesRows()}
                            </tbody>
                        </Table>

                    </Container>
                </Modal.Body>
            </Modal>
        </Fragment>

    );

}