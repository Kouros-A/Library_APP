/* eslint-disable indent */
import React, { useState, Fragment, useContext } from 'react';
import { Button, Container, Form, FormControl, Modal } from 'react-bootstrap';
import { Formik } from 'formik';
import { useServer } from '../Modules/Server';
import { useNavigate } from 'react-router-dom';
import './../scss/components/_signin.scss';
import { SStorage, SStorageKey } from '../Modules/StorageMgr';
import { Context } from '../Modules/Contexts';

interface SignInValues {
    username: string;
    password: string;
}

const initialValues: SignInValues = {
    username: '',
    password: '',
};

export default function AdminSignInPage(): JSX.Element {

    const [passwordShown, setPasswordShown] = useState(false);

    const [showFailModal, setFailModal] = useState(false);

    const { postSignInStudent, postSignInLibrarian } = useServer();

    const { setLocation } = useContext(Context);
    const history = useNavigate();


    const togglePassword = () => {
        setPasswordShown(!passwordShown);
    };


    return (
        <Fragment>
            <Container className="signin-card">
                <Formik
                    initialValues={initialValues}
                    onSubmit={values => {
                        postSignInStudent({ username: values.username, password: values.password },
                            (response) => {
                                const { hasError } = response;
                                console.info('Error: ' + hasError);

                                if (!hasError) {

                                    SStorage.set(SStorageKey.Login, '1');
                                    SStorage.set(SStorageKey.Username, values.username);
                                    SStorage.set(SStorageKey.UserType, 'student');
                                    SStorage.set(SStorageKey.UserID, response.user_id.toString());
                                    setLocation({ lat: response.lat, lon: response.lon });
                                    history('/Student');
                                    return;
                                }
                            }, (err) => {

                                console.info('Error: ' + err.response.status);
                                setFailModal(true);
                            });
                        postSignInLibrarian({ username: values.username, password: values.password },
                            (response) => {
                                const { hasError } = response;
                                if (!hasError) {
                                    const libId = response.library_id.toString();
                                    SStorage.set(SStorageKey.Username, values.username);
                                    SStorage.set(SStorageKey.Login, '1');
                                    SStorage.set(SStorageKey.UserType, 'librarian');
                                    SStorage.set(SStorageKey.UserID, libId);
                                    history('/Librarian');
                                    return;
                                }
                            }, (err) => {

                                console.info('Error: ' + err.response.status);
                                setFailModal(true);
                            });

                    }}
                >
                    {({
                        handleSubmit,
                        handleChange,
                        values,
                    }) => (
                        <Form noValidate onSubmit={handleSubmit}>
                            <div className="row">
                                <div className="col">
                                    <Form.Group>
                                        <Form.Label>Username:</Form.Label>
                                        <FormControl
                                            type="text"
                                            name="username"
                                            value={values.username}
                                            onChange={handleChange('username')}
                                        />
                                    </Form.Group>
                                </div>
                            </div>
                            <div className="row">
                                <div className="col">
                                    <Form.Group>
                                        <Form.Label>Password:</Form.Label>
                                        <FormControl
                                            type={passwordShown ? 'text' : 'password'}
                                            name="password"
                                            value={values.password}
                                            onChange={handleChange('password')}
                                        />
                                        <i>
                                            <Button className='button-pass' onClick={togglePassword} >
                                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-eye" viewBox="0 0 16 16">
                                                    <path d="M16 8s-3-5.5-8-5.5S0 8 0 8s3 5.5 8 5.5S16 8 16 8zM1.173 8a13.133 13.133 0 0 1 1.66-2.043C4.12 4.668 5.88 3.5 8 3.5c2.12 0 3.879 1.168 5.168 2.457A13.133 13.133 0 0 1 14.828 8c-.058.087-.122.183-.195.288-.335.48-.83 1.12-1.465 1.755C11.879 11.332 10.119 12.5 8 12.5c-2.12 0-3.879-1.168-5.168-2.457A13.134 13.134 0 0 1 1.172 8z" />
                                                    <path d="M8 5.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM4.5 8a3.5 3.5 0 1 1 7 0 3.5 3.5 0 0 1-7 0z" />
                                                </svg>
                                            </Button>
                                        </i>
                                    </Form.Group>
                                </div>
                            </div>
                            <Button className="button" type="submit">Sign In</Button>
                        </Form>
                    )

                    }


                </Formik>
                <Modal show={showFailModal} onHide={() => setFailModal(false)}>
                    <Modal.Header closeButton>
                        <Modal.Title>Sign in failed.</Modal.Title>
                    </Modal.Header>
                </Modal>

            </Container>
        </Fragment>

    );
}