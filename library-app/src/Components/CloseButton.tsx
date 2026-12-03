/* eslint-disable indent */
import React from 'react';
import { Button } from 'react-bootstrap';

export const CloseButton = ({ onClick }: { onClick: () => void }): JSX.Element => {
    return (
        <Button variant='danger' size='sm' className='rounded-pill'
            style={{
                height: 20, width: 20,
            }}
            onClick={onClick}
        />
    );
};