/* eslint-disable indent */
import { Formik } from 'formik';
import React, { useState, Fragment, useEffect } from 'react';
import { Form, FormGroup, FormControl, Button, Container } from 'react-bootstrap';
import './../../scss/components/_editprofile.scss';
import { useServer } from '../../Modules/Server';
import { StudentData } from '../../Modules/ServerTypes';
import { SStorage, SStorageKey } from '../../Modules/StorageMgr';

export default function EditStudentProfile(): JSX.Element {


  // const [personalpage, setPersonalPage] = useState('');

  const [passwordShown, setPasswordShown] = useState(false);

  const emptyData: StudentData = {
    user_id: 0,
    username: '',
    email: '',
    password: '',
    firstname: '',
    lastname: '',
    gender: '',
    country: '',
    city: '',
    address: '',
    student_type: '',
    student_id: '',
    university: '',
    department: '',
    lat: 0,
    lon: 0,
    telephone: '',
    personalpage: '',
  };

  const [initialValues, setInitialValues] = useState(emptyData);

  let username;

  const { postStudentEdit, getLoggedStudent } = useServer();

  //const [data, setData] = useState({} as StudentData);


  if (SStorage.get(SStorageKey.Username) != null)
    username = SStorage.get(SStorageKey.Username);

  useEffect(() => {

    let isMounted = true;

    getLoggedStudent({ username: username }, (info) => {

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
      <Container className="card">
        <h4 > Edit Profile:</h4><br></br>
        <Formik
          enableReinitialize={true}
          initialValues={initialValues}
          onSubmit={values => {
            postStudentEdit({ user_id: values.user_id, password: values.password, firstname: values.firstname, lastname: values.lastname, birthdate: values.birthdate, gender: values.gender, country: values.country, city: values.city, address: values.address, student_type: values.student_type, telephone: values.telephone, personalpage: values.personalpage }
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
                    <Form.Label>User id:</Form.Label>
                    <FormControl
                      type="text"
                      value={values.user_id}
                      disabled
                    />
                  </FormGroup>
                </div>
                <div className="column">
                  <FormGroup className="column">
                    <Form.Label>Username:</Form.Label>
                    <FormControl
                      type="text"
                      value={values.username}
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
                      value={values.email}
                      disabled
                    />
                  </FormGroup>
                </div>
                <div className="column">
                  <FormGroup>
                    <Form.Label>Password</Form.Label>
                    <FormControl
                      type={passwordShown ? 'text' : 'password'}
                      value={values.password}
                      onChange={handleChange('password')}
                      name="password"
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
                      value={values.firstname}
                      onChange={handleChange('firstname')}
                      name="firstname"
                    />
                  </FormGroup>
                </div>
                <div className="column">
                  <FormGroup>
                    <Form.Label>Last Name:</Form.Label>
                    <FormControl
                      type="text"
                      value={values.lastname}
                      onChange={handleChange('lastname')}
                      name="lastname"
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
                      value={values.birthdate}
                      onChange={handleChange('birthdate')}
                      name="birthdate"
                    />
                  </FormGroup>
                </div>
                <div className="column">
                  <FormGroup>
                    <Form.Label>Gender:</Form.Label>
                    <FormControl
                      type="text"
                      value={values.gender}
                      onChange={handleChange('gender')}
                      name="gender"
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
                      value={values.country}
                      onChange={handleChange('country')}
                      name="country"
                    />
                  </FormGroup>
                </div>
                <div className="column">
                  <FormGroup>
                    <Form.Label>City</Form.Label>
                    <FormControl
                      type="text"
                      value={values.city}
                      onChange={handleChange('city')}
                      name="city"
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
                      value={values.address}
                      onChange={handleChange('address')}
                      name="address"
                    />
                  </FormGroup>
                </div>
                <div className="column">
                  <FormGroup>
                    <Form.Label>Telephone</Form.Label>
                    <FormControl
                      type="text"
                      value={values.telephone}
                      onChange={handleChange('telephone')}
                      name="telephone"
                    />
                  </FormGroup>
                </div>

              </div>
              <div className="row" >
                <div className="column" >
                  <FormGroup>
                    <Form.Label>Student Type:</Form.Label>
                    <FormControl
                      type="text"
                      value={values.student_type}
                      onChange={handleChange('student_type')}
                      name="student_type"
                    />
                  </FormGroup>
                </div>
                <div className="column"><FormGroup>
                  <Form.Label>Student Id:</Form.Label>
                  <FormControl
                    type="text"
                    value={values.student_id}
                    onChange={handleChange('student_id')}
                    name="student_id"
                    disabled
                  />
                </FormGroup>
                </div>
              </div>

              <div className="row">
                <div className="column" >
                  <FormGroup>
                    <Form.Label>Student Id From Date:</Form.Label>
                    <FormControl
                      type="date"
                      value={values.student_id_from_date}
                      onChange={handleChange('student_id_from_date')}
                      name="birthdate"
                      disabled
                    />
                  </FormGroup>
                </div>
                <div className="column" >
                  <FormGroup>
                    <Form.Label>Student Id To Date:</Form.Label>
                    <FormControl
                      type="date"
                      value={values.student_id_to_date}
                      onChange={handleChange('student_id_to_date')}
                      name="student_id_to_date"
                      disabled
                    />
                  </FormGroup>
                </div>

              </div>

              <div className="row" >
                <div className="column">
                  <FormGroup>
                    <Form.Label>University</Form.Label>
                    <FormControl
                      type="text"
                      value={values.university}
                      onChange={handleChange('university')}
                      name="university"
                      disabled
                    />
                  </FormGroup>
                </div>
                <div className="column" >
                  <FormGroup>
                    <Form.Label>Department:</Form.Label>
                    <FormControl
                      type="text"
                      value={values.department}
                      onChange={handleChange('department')}
                      name="department"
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
                      onChange={handleChange('lat')}
                      name="lat"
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
                      onChange={handleChange('lon')}
                      name="lon"
                      disabled
                    />
                  </FormGroup>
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

