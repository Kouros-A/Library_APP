/* eslint-disable indent */

import React from 'react';
import { Modal, Row, Col, Button } from 'react-bootstrap';
import { CloseButton } from './CloseButton';

interface ConfirmationModalProps {
    show: boolean;
    bodyText?: string;
    onAccept: () => void;
    acceptVariant?: string;
    acceptText: string;
    onDecline: () => void;
    declineVariant?: string;
    declineText: string;
}

export const ConfirmationModal = (props: ConfirmationModalProps): JSX.Element => {


    const getBodyElement = (): JSX.Element | null => {
        if (!props.bodyText) return null;

        return (
            <Modal.Body>
                {props.bodyText}
            </Modal.Body>
        );
    };

    return (
        <Modal
            show={props.show}
            backdrop='static'
            centered
        >
            <Modal.Header>
                <Modal.Title>
                    Confirmation
                </Modal.Title>
                <CloseButton onClick={props.onDecline} />
            </Modal.Header>
            {getBodyElement()}
            <Modal.Footer>
                <Row style={{ width: '100%' }}>
                    <Col style={{ textAlign: 'center' }}>
                        <Button variant={props.declineVariant} className='rounded-pill' style={{ width: '80%' }} onClick={props.onDecline}>
                            {props.declineText}
                        </Button>
                    </Col>
                    <Col style={{ textAlign: 'center' }}>
                        <Button variant={props.acceptVariant} className='rounded-pill' style={{ width: '80%' }} onClick={props.onAccept}>
                            {props.acceptText}
                        </Button>
                    </Col>
                </Row>
            </Modal.Footer>
        </Modal>
    );
};