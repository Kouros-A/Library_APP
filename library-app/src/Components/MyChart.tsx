/* eslint-disable indent */

import React from 'react';
import { Container } from 'react-bootstrap';
import { Chart } from 'react-google-charts';
import { StatsType } from '../Modules/ServerTypes';


interface ChartProps {
    show: boolean;
    data: StatsType[];
}


export const MyChart = (props: ChartProps): JSX.Element => {

    const data = props.data.map(object => [object.name, object.value]);
    data.unshift(['Genre', 'Count']);



    return (
        <Container>
            {data ?
                <Chart
                    chartType="PieChart"
                    data={data}

                    width="100%"
                    height="300px"
                    legendToggle
                /> : null
            }

        </Container>

    );


};