/* eslint-disable indent */
import React from 'react';
import { MapContainer, TileLayer, useMapEvents, Marker, Popup } from 'react-leaflet';
import { Container, Modal } from 'react-bootstrap';
import 'leaflet/dist/images/marker-shadow.png';
import 'leaflet/dist/leaflet.css';
import 'leaflet/dist/images/marker-icon.png';
import 'leaflet/dist/images/marker-icon-2x.png';




function MyComponent() {
    const map = useMapEvents({
        click: () => {
            map.locate();
        },
        locationfound: (location) => {
            console.log('location found:', location);
        },
    });
    return null;
}



type mapProps = { addressInformation: string, position: { lat: number, lng: number }, isMapVisible: boolean, disableMap: () => void }
export default function Map({ addressInformation, position, isMapVisible, disableMap }: mapProps): JSX.Element {

    const center = { lat: position.lat, lng: position.lng };
    console.info(center);




    return (
        <Container style={{ height: '80%', width: '80%' }}>
            <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.3/dist/leaflet.css" />
            <Modal
                show={isMapVisible}
                className="modal"
                onHide={disableMap}
                style={{
                    alignSelf: 'center',
                }}
                size='lg'
            >
                <Modal.Header>
                    <Modal.Title>Map</Modal.Title>
                </Modal.Header>
                <Modal.Body>

                    <MapContainer style={{ height: '700px', width: '100%' }} center={center} zoom={13}  >

                        <TileLayer
                            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                        />
                        <Marker position={position} >
                            <Popup>
                                {addressInformation}
                            </Popup></Marker>
                        <MyComponent />
                    </MapContainer>
                </Modal.Body>

            </Modal>
        </Container>);

}