/* eslint-disable indent */


import React, { Fragment, useState, useContext } from 'react';
import { Button, Col, Container, Form, Modal, Row } from 'react-bootstrap';
import { Context } from '../Modules/Contexts';


import './../scss/components/_starRating.scss';



export const StarRating = (): JSX.Element => {
    const [rating, setRating] = useState(0);
    const [hover, setHover] = useState(0);


    const { updateStarRating } = useContext(Context);

    return (
        <Container>
            {[...Array(5)].map((star, index) => {
                index += 1;
                return (
                    <button type="button" key={index} className={index <= (hover || rating) ? 'on' : 'off'}
                        onClick={() => { updateStarRating(index); setRating(index); }}
                        onMouseEnter={() => setHover(index)}
                        onMouseLeave={() => setHover(rating)}
                    >
                        <span className='star'>
                            &#9733;
                        </span>

                    </button>
                );
            })}
        </Container >


    );
};