/* eslint-disable indent */

import React, { Fragment, useState, useContext } from 'react';
import { Button, Col, Container, Form, Modal, Row } from 'react-bootstrap';
import { useServer } from '../Modules/Server';
import { CloseButton } from './CloseButton';
import { ConfirmationModal } from './ConfirmationModal';
import { StarRating } from './StarRating';
import { Context } from '../Modules/Contexts';

interface SendMessageModalProps {
    show: boolean;
    onHide: () => void;
    msg: string;
    setMsg: (val: string) => void;
    /**
     * User Id
     */
    userID: number;
    isbn: string | null;

}

export const SendMessageModal = (props: SendMessageModalProps): JSX.Element => {


    const { postReviewMessage } = useServer();
    const { rating, updateStarRating } = useContext(Context);
    const [showConfirmation, setShowConfirmation] = useState(false);

    const hide = () => {
        props.setMsg('');
        setShowConfirmation(false);
        props.onHide();
    };

    const sendReview = () => {
        if (props.isbn !== null)
            postReviewMessage({ userID: props.userID, isbn: props.isbn, message: props.msg, score: rating },
                (res) => { updateStarRating(0); console.info(res); sessionStorage.removeItem('isbn'); });



        hide();
    };

    return (
        <Fragment>

            <Modal
                show={props.show}
                onHide={hide}
                size='lg'
                centered
            >
                <Modal.Header>
                    <Container>
                        <StarRating />
                    </Container>
                    <Modal.Title>
                        Send Review
                    </Modal.Title>
                    <CloseButton onClick={hide} />
                </Modal.Header>
                <Modal.Body>
                    <Form.Control as='textarea' value={props.msg} size='lg'
                        rows={10}
                        style={{
                            wordWrap: 'break-word', overflowWrap: 'break-word',
                            resize: 'none',
                        }}
                        onChange={(e) => props.setMsg(e.target.value)}
                    />
                </Modal.Body>
                <Modal.Footer>
                    <Container>
                        <Row>
                            <Col>
                                <Button className='rounded-pill py-2 px-3' variant='secondary' onClick={hide} >Cancel</Button>
                            </Col>
                            <Col style={{ textAlign: 'right' }}>
                                <Button className='rounded-pill py-2 px-3' variant='info' disabled={!props.msg.length} onClick={() => setShowConfirmation(true)}>
                                    <p className='mx-1' style={{ display: 'inline' }}>Send</p>
                                </Button>
                            </Col>
                        </Row>
                    </Container>
                </Modal.Footer>
            </Modal>
            <ConfirmationModal
                show={showConfirmation}
                onAccept={sendReview}
                acceptText={'Send'}
                onDecline={() => hide()} declineText={'Cancel'} declineVariant='secondary'
            />
        </Fragment>
    );
};