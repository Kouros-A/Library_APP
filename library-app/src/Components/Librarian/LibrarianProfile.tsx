/* eslint-disable indent */
import { Formik } from 'formik';
import React, { useState, Fragment, useEffect } from 'react';
import { Form, FormGroup, FormControl, Button, Container } from 'react-bootstrap';
import './../../scss/components/_editprofile.scss';
import { useServer } from '../../Modules/Server';
import { LibrarianData } from '../../Modules/ServerTypes';
import { SStorage, SStorageKey } from '../../Modules/StorageMgr';


export default function EditLibrarianProfile(): JSX.Element {

  const emptyData: LibrarianData = {
    library_id: 0,
    username: '',
    firstname: '',
    lastname: '',
    password: '',
    email: '',
    personalpage: '',
    address: '',
    telephone: '',
    birthdate: '',
    gender: '',
    libraryname: '',
    libraryinfo: '',
    city: '',
    country: '',
    lat: 0,
    lon: 0,
  };


  const [passwordShown, setPasswordShown] = useState(false);

  const [initialValues, setInitialValues] = useState(emptyData);

  let username;

  const { postLibrarianEdit, getLoggedLibrarian } = useServer();

  if (SStorage.get(SStorageKey.Username) != null)
    username = SStorage.get(SStorageKey.Username);

  useEffect(() => {

    let isMounted = true;

    getLoggedLibrarian({ username: username }, (info) => {
      if (isMounted) {
        console.info(info[0]);
        setInitialValues(info[0]);
      }
    });

    return function cleanup() { isMounted = false; };

  }, []);
  const togglePassword = () => {
    setPasswordShown(!passwordShown);
  };


  return (
    <Fragment>
      <Container className="card-lib">
        <h4 > Edit Profile:</h4><br></br>
        <Formik
          enableReinitialize={true}
          initialValues={initialValues}
          onSubmit={values => {
            postLibrarianEdit({ library_id: values.library_id, password: values.password, firstname: values.firstname, lastname: values.lastname, birthdate: values.birthdate, gender: values.gender, country: values.country, city: values.city, address: values.address, telephone: values.telephone, libraryname: values.libraryname, libraryinfo: values.libraryinfo, personalpage: values.personalpage }
              , (success) => {
                if (success) {
                  alert('Profile updated successfully');
                } else {
                  alert('Profile update failed');
                }
              },
            );
          }}
        >
          {({
            handleSubmit,
            handleChange,
            values,
          }) => (
            <Form noValidate onSubmit={handleSubmit} >
              <div className="row">
                <div className="column">
                  <FormGroup>
                    <Form.Label>Library id:</Form.Label>
                    <FormControl
                      type="text"
                      name="library_id"
                      value={values.library_id}
                      onChange={handleChange('library_id')}
                      disabled
                    />
                  </FormGroup>
                </div>
                <div className="column">
                  <FormGroup className="column">
                    <Form.Label>Username:</Form.Label>
                    <FormControl
                      type="text"
                      name="username"
                      value={values.username}
                      onChange={handleChange('username')}
                      disabled
                    />
                  </FormGroup>
                </div>

              </div>
              <div className="row">
                <div className="column">
                  <FormGroup>
                    <Form.Label>Email</Form.Label>
                    <FormControl
                      type="email"
                      name="email"
                      value={values.email}
                      onChange={handleChange('email')}
                      disabled
                    />
                  </FormGroup>
                </div>
                <div className="column">
                  <FormGroup>
                    <Form.Label>Password</Form.Label>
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

                  </FormGroup>
                </div>

              </div>
              <div className="row">
                <div className="column">
                  <FormGroup>
                    <Form.Label>First Name:</Form.Label>
                    <FormControl
                      type="text"
                      name="firstname"
                      value={values.firstname}
                      onChange={handleChange('firstname')}
                    />
                  </FormGroup>
                </div>
                <div className="column">
                  <FormGroup>
                    <Form.Label>Last Name:</Form.Label>
                    <FormControl
                      type="text"
                      name="lastname"
                      value={values.lastname}
                      onChange={handleChange('lastname')}
                    />
                  </FormGroup>
                </div>
              </div>
              <div className="row">
                <div className="column">
                  <FormGroup>
                    <Form.Label>Birth date:</Form.Label>
                    <FormControl
                      type="date"
                      name="birthdate"
                      value={values.birthdate}
                      onChange={handleChange('birthdate')}
                    />
                  </FormGroup>
                </div>
                <div className="column">
                  <FormGroup>
                    <Form.Label>Gender:</Form.Label>
                    <FormControl
                      type="text"
                      name="gender"
                      value={values.gender}
                      onChange={handleChange('gender')}
                    />
                  </FormGroup>
                </div>
              </div>
              <div className="row">
                <div className="column">
                  <FormGroup>
                    <Form.Label>Country</Form.Label>
                    <FormControl
                      type="text"
                      name="country"
                      value={values.country}
                      onChange={handleChange('country')}
                    />
                  </FormGroup>
                </div>
                <div className="column">
                  <FormGroup>
                    <Form.Label>City</Form.Label>
                    <FormControl
                      type="text"
                      name="city"
                      value={values.city}
                      onChange={handleChange('city')}
                    />
                  </FormGroup>
                </div>
              </div>
              <div className="row">
                <div className="column">
                  <FormGroup>
                    <Form.Label>Address:</Form.Label>
                    <FormControl
                      type="text"
                      name="address"
                      value={values.address}
                      onChange={handleChange('address')}
                    />
                  </FormGroup>
                </div>
                <div className="column">
                  <FormGroup>
                    <Form.Label>Telephone:</Form.Label>
                    <FormControl
                      type="text"
                      name="telephone"
                      value={values.telephone}
                      onChange={handleChange('telephone')}
                    />
                  </FormGroup>
                </div>

              </div>

              <div className="row" >
                <div className="column">
                  <FormGroup>
                    <Form.Label>Library Name:</Form.Label>
                    <FormControl
                      type="text"
                      name="libraryname"
                      value={values.libraryname}
                      onChange={handleChange('libraryname')}
                      disabled
                    />
                  </FormGroup>
                </div>
                <div className="column" >
                  <FormGroup>
                    <Form.Label>Library Info:</Form.Label>
                    <FormControl
                      type="text"
                      name="libraryinfo"
                      value={values.libraryinfo}
                      onChange={handleChange('libraryinfo')}
                      disabled
                    />
                  </FormGroup>
                </div>

              </div>
              <div className="row">
                <div className="column">
                  <FormGroup>
                    <Form.Label>Latitude:</Form.Label>
                    <FormControl
                      type="number"
                      value={values.lat}
                      onChange={handleChange}
                      disabled
                    />
                  </FormGroup>
                </div>
                <div className="column">
                  <FormGroup>
                    <Form.Label>Longitude:</Form.Label>
                    <FormControl
                      type="number"
                      value={values.lon}
                      onChange={handleChange}
                      disabled
                    />
                  </FormGroup>
                </div>
                <FormGroup>
                  <Form.Label>Personal Site:</Form.Label>
                  <FormControl
                    type="text"
                    name="personalpage"
                    value={values.personalpage}
                    onChange={handleChange('personalpage')}

                  />
                </FormGroup>
              </div>
              <div className="row">
                <div className="column">

                </div>


              </div>


              <Button className="button" type="submit">Update</Button>
            </Form>
          )
          }
        </Formik>

      </Container>
    </Fragment>

  );
}

