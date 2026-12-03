/* eslint-disable indent */
import React, { useState, Fragment, useEffect } from 'react';
import { Button, Container, Form, Modal, FormGroup, FormControl } from 'react-bootstrap';
import { useServer } from '../../Modules/Server';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import '../../scss/components/_addbook.scss';
import CancelIcon from '@mui/icons-material/Cancel';
import { SStorage, SStorageKey } from '../../Modules/StorageMgr';

export default function AddAvailability(): JSX.Element {

    let username;

    if (SStorage.get(SStorageKey.Username) != null) username = SStorage.get(SStorageKey.Username);


    const { postBookAvailabilty, getLoggedLibrarian } = useServer();

    const [showModal, setShowModal] = useState(false);
    const [modalMessage, setModalMessage] = useState('');
    const [isbn, setIsbn] = useState('');
    const [lib_id, setLib_id] = useState(0);
    const [showSuccess, setShowSuccess] = useState(false);

    useEffect(() => {

        let isMounted = true;

        getLoggedLibrarian({ username: username }, (info) => {
            if (isMounted) {
                setLib_id(info[0].library_id);
            }
        });

        return function cleanup() { isMounted = false; };

    }, []);

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        try {
            postBookAvailabilty({ isbn: isbn, library_id: lib_id, available: 'true' }, (response) => {
                const { message, changed } = response;
                setModalMessage(message);
                if (changed == 1) {
                    setShowSuccess(true);
                } else {
                    setShowSuccess(false);
                }
                setShowModal(true);
            });
        } catch {
            console.info('Error: ');
        }
    };


    return (
        <Fragment>
            <Container className="availability-card">
                <h2>Add availability for a book to your library</h2>



                <Form onSubmit={handleSubmit}>
                    <Container className="row">
                        <Container className="column">
                            <FormGroup>
                                <Form.Label>Book ISBN:</Form.Label>
                                <FormControl
                                    type="text"
                                    name="isbn"
                                    value={isbn}
                                    onChange={(e) => { setIsbn(e.target.value); }}
                                />

                            </FormGroup>

                        </Container>
                    </Container>

                    <Button type="submit" className="button">Add availability</Button>
                </Form>



                {showModal ?
                    <Container>
                        <Modal className='text' size='lg' show={showModal} onHide={() => setShowModal(false)}>
                            <Modal.Header closeButton>
                                <Modal.Title>Book availability</Modal.Title>
                            </Modal.Header>
                            <Modal.Body>
                                <Container>

                                    <h3>{modalMessage}</h3>
                                    <br></br>
                                    {
                                        showSuccess ?

                                            <CheckCircleIcon style={{ width: '100%', height: '100%', color: 'green' }} />
                                            :

                                            <CancelIcon style={{ width: '100%', height: '100%', color: 'red' }} />
                                    }
                                </Container>
                            </Modal.Body>
                        </Modal>
                    </Container>
                    : null}

            </Container>
        </Fragment>

    );
}