import React, { useState, Fragment } from 'react';
import { Button, Col, Container, Form, Modal, Row } from 'react-bootstrap';
import { Formik, Field } from 'formik';
import * as yup from 'yup';
import { Stage } from '../Modules/Common';
import Map from './Map';
import axios from 'axios';
import { SignUpStudentData, SignUpLibrarianData } from '../Modules/ServerTypes';
import { useServer } from '../Modules/Server';


const schema = yup.object().shape({
	firstname: yup.string()
		.min(3, 'Too Short!')
		.max(30, 'Too Long!')
		.required('Required'),
	lastname: yup.string()
		.min(3, 'Too Short!')
		.max(30, 'Too Long!')
		.required('Required'),
	username: yup.string()
		.min(8, 'Too Short!')
		.max(50, 'Too Long!')
		.test('is-unique', 'Username already exists', async (value) => {
			return new Promise(resolve => {

				const handle = setTimeout(async () => {
					try {

						const response = await axios.get(`http://localhost:3003/users/username/${value}`);
						console.info(response);

						if (response.data.hasError) resolve(false);
						resolve(true);
					} catch (err) { console.info(err); resolve(false); }
				}, 1000);
				return () => clearTimeout(handle);
			});


		})

		.required('Required'),
	email: yup.string()
		.min(8, 'Too Short!')
		.matches(/[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/, 'Not correct Format')
		.required('Required')
		.test('is-unique', 'Email already exists', async (value) => {
			return new Promise(resolve => {

				const handle = setTimeout(async () => {
					try {

						const response = await axios.get(`http://localhost:3003/users/email/${value}`);
						console.info(response);

						if (response.data.hasError) resolve(false);
						resolve(true);
					} catch (err) { console.info(err); resolve(false); }
				}, 1000);
				return () => clearTimeout(handle);
			});
		}),




	password: yup.string()
		.matches(/(?=.*\d)(?=.*[a-zA-Z]).{8,12}/, 'Not correct Format')
		.required('Required'),


	confirmationPassword: yup.string()
		.oneOf([yup.ref('password'), null], 'Passwords must match'),

	student_id: yup.string().length(12, 'Must be 12 digits').when('userType', { is: 'student', then: yup.string().required('Required'), otherwise: yup.string().notRequired() }).matches(/^[0-9]*$/, 'Only digits')
		.test('is-unique', 'Registration Number already exists', async (value) => {
			return new Promise(resolve => {

				const handle = setTimeout(async () => {
					try {

						const response = await axios.get(`http://localhost:3003/users/student_id/${value}`);
						console.info(response);

						if (response.data.hasError) resolve(false);
						resolve(true);
					} catch (err) { console.info(err); resolve(false); }
				}, 1000);
				return () => clearTimeout(handle);
			});


		})
	,


	personalpage: yup.string().required('Required'),

	address: yup.string().required('Required'),

	telephone: yup.string().required('Required').min(10, 'Too Short!').max(14, 'Too Long!').matches(/^[0-9]*$/, 'Only digits'),

	birthDate: yup.date().required('Required').min('1920-01-01', 'Too old birthday').max('2006-12-31', 'Too young birthday'),

	gender: yup.string().required('Required'),

	userType: yup.string().required('Required'),

	student_type: yup.string().when('userType', { is: 'student', then: yup.string().required('Required'), otherwise: yup.string().notRequired() }),

	student_id_from_date: yup.date().when('userType', { is: 'student', then: yup.date().required('Required'), otherwise: yup.date().notRequired() }).min('2016-01-01', 'Too old start student pass date').max('2023-01-01', 'Too young start student pass date'),

	student_id_to_date: yup.date().when('userType', { is: 'student', then: yup.date().required('Required'), otherwise: yup.date().notRequired() }).min('2016-01-01', 'Too young end student pass date'),

	university: yup.string().when('userType', { is: 'student', then: yup.string().required('Required'), otherwise: yup.string().notRequired() }),

	department: yup.string().when('userType', { is: 'student', then: yup.string().required('Required'), otherwise: yup.string().notRequired() }).min(3, 'Too Short!').max(50, 'Too Long!'),

	country: yup.string().required('Required'),

	city: yup.string().required('Required').min(3, 'Too Short!').max(50, 'Too Long!'),

	libraryname: yup.string().when('userType', { is: 'librarian', then: yup.string().required('Required'), otherwise: yup.string().notRequired() }).min(3, 'Too Short!').max(50, 'Too Long!'),
	libraryinfo: yup.string().when('userType', { is: 'librarian', then: yup.string().required('Required'), otherwise: yup.string().notRequired() }).min(3, 'Too Short!').max(2500, 'Too Long!'),




});

interface FormValues {
	username: string;
	firstname: string;
	lastname: string;
	password: string;
	confirmationPassword: string;
	email: string;
	personalpage: string;
	address: string;
	telephone: string;
	birthDate?: string;
	gender: string;
	userType: string;
	student_type: string,
	student_id: string,
	student_id_from_date: string,
	student_id_to_date: string,
	university: string,
	department: string,
	libraryname: string,
	libraryinfo: string,
	city: string,
	country: string,

}


const initialValues: FormValues = Stage.getIsDev() ? {

	username: 'nickcdfcdf',
	firstname: 'nikos',
	lastname: 'tzanakis',
	password: 'dsssd3234',
	confirmationPassword: 'dsssd3234',
	email: 'csd4349@csd.uoc.gr',
	personalpage: 'http://localhost:8080/LibraryServer',
	address: 'Dimokratias 1',
	telephone: '6987654324',
	birthDate: '1980-01-01',
	gender: 'male',
	userType: 'student',
	student_type: 'Undergraduate',
	student_id: '678967896781',
	student_id_from_date: '2019-01-01',
	student_id_to_date: '2022-01-01',
	university: 'UOC',
	department: 'CSD',
	libraryname: 'Vikelea',
	libraryinfo: 'YOLO',
	city: 'Heraklion',
	country: 'GR',
} : {
	username: '',
	firstname: '',
	lastname: '',
	password: '',
	confirmationPassword: '',
	email: '',
	personalpage: '',
	address: '',
	telephone: '',
	birthDate: '1980-01-01',
	gender: '',
	userType: '',
	student_type: '',
	student_id: '',
	student_id_from_date: '2016-01-01',
	student_id_to_date: '2016-01-01',
	university: '',
	department: '',
	libraryname: '',
	libraryinfo: '',
	city: '',
	country: '',
};


export default function RegisterPage(): JSX.Element {

	const [userTypeModal, setUserTypeModal] = useState(true);
	const [showMap, setShowMap] = useState(false);


	const [position, setPosition] = useState({ lat: 0, lng: 0 });

	const [addressInformation, setAddressInformation] = useState('');

	const [missingFieldForMap, setMissingFieldForMap] = useState('');

	const [showSubmitStatusModal, setShowSubmitStatusModal] = useState(false);

	const [submitStatusMessage, setSubmitStatusMessage] = useState('');


	const { postSignUpStudentAsync, postSignUpLibrarianAsync } = useServer();


	/*
	const AutoCheckRegistered = () => {
		const { values } = useFormikContext<Record<string, any>>();
		React.useEffect(() => {
			const handle = setTimeout(() => {
	
	
			}, 1000);
			return () => {
				clearTimeout(handle);
			};
	
		}, [values.username, values.email, values.student_id]);
		return null;
	
	
	
	};
	*/


	const signUp = async (values: FormValues) => {
		if (values.userType === 'student') {


			const studentSignUpData: SignUpStudentData = {
				username: values.username,
				firstname: values.firstname,
				lastname: values.lastname,
				password: values.password,
				email: values.email,
				personalpage: values.personalpage,
				address: values.address,
				telephone: values.telephone,
				birthdate: values.birthDate,
				gender: values.gender,
				student_type: values.student_type,
				student_id: values.student_id,
				student_id_from_date: values.student_id_from_date,
				student_id_to_date: values.student_id_to_date,
				university: values.university,
				city: values.city,
				country: values.country,
				department: values.department,
				lat: position.lat,
				lon: position.lng,





			};


			postSignUpStudentAsync(studentSignUpData, (res) => {
				console.info('postSignUpStudentAsync');
				//succesfull submit
				setShowSubmitStatusModal(true);
				setSubmitStatusMessage('Succesfully Registered!');
				console.info(res);
			}, () => {
				console.info('Sign Up failed');
			});


		} else {
			const librarianSignUpData: SignUpLibrarianData = {
				username: values.username,
				firstname: values.firstname,
				lastname: values.lastname,
				password: values.password,
				email: values.email,
				personalpage: values.personalpage,
				address: values.address,
				telephone: values.telephone,
				birthdate: values.birthDate,
				gender: values.gender,
				libraryname: values.libraryname,
				libraryinfo: values.libraryinfo,
				city: values.city,
				country: values.country,
				lat: position.lat,
				lon: position.lng,
			};


			postSignUpLibrarianAsync(librarianSignUpData, (res) => {
				console.info('postSignUpStudentAsync');
				//succesfull submit
				setShowSubmitStatusModal(true);
				setSubmitStatusMessage('Succesfully Registered!');
				console.info(res);
			});


		}

	};


	function onMySubmit(values: FormValues) {

		signUp(values);
	}



	async function LocateMe(street: string, city: string, country: string) {


		const options = {
			method: 'GET',
			url: 'https://forward-reverse-geocoding.p.rapidapi.com/v1/forward',
			params: {
				street: street,
				city: city,
				country: country,

			},
			headers: {
				'X-RapidAPI-Key': '2ea9b3cee0msh741eb9a657abf2ap1545fajsnc36586c46df2',
				'X-RapidAPI-Host': 'forward-reverse-geocoding.p.rapidapi.com',
			},
		};
		try {
			schema.fields.address.validateSync(street);
			schema.fields.city.validateSync(city);
			schema.fields.country.validateSync(country);
		} catch (e) {
			setMissingFieldForMap('Please fill in the address, city and country fields');
			return;
		}
		setMissingFieldForMap('');

		return (await axios.request(options).then(function (response) {
			console.log(response.data);
			if (response.data.length === undefined) {
				alert('No results found');
				return;
			} else {
				const residence = response.data[0]['display_name'];
				if (!residence?.includes('Crete')) {
					alert('You must be in Crete to register');
					return;
				}
				setAddressInformation(residence);
				setPosition({ lat: response.data[0].lat, lng: response.data[0].lon });
				setShowMap(true);
			}

		}).catch(function (error) {
			console.error(error);
		}));
	}


	return (
		<Fragment>
			<Container>
				<Formik
					validationSchema={schema}
					initialValues={initialValues}
					onSubmit={onMySubmit}
				>
					{({
						handleSubmit,
						handleChange,
						values,
						errors,
						setFieldValue,


					}) => (

						<Form noValidate onSubmit={handleSubmit}>

							<Container className="grid-container">


								<Form.Group as={Row} controlId="validationFormik01">
									<Form.Label column sm={2}>
										Username
									</Form.Label>
									<Col sm={10}>
										<Form.Control value={values.username} onChange={(val) => { errors.username = ' '; handleChange(val); }} name="username" isInvalid={!!errors.username} type="text" placeholder="username" />
										<Form.Control.Feedback type="invalid">
											{errors.username}
										</Form.Control.Feedback>
									</Col>
								</Form.Group>


								<Form.Group as={Row} controlId="validationFormik02">
									<Form.Label column sm={2}>
										Email
									</Form.Label>
									<Col sm={10}>
										<Form.Control value={values.email} onChange={(val) => { errors.email = ' '; handleChange(val); }} name="email" isInvalid={!!errors.email} type="text" placeholder="email" />
										<Form.Control.Feedback type="invalid">
											{errors.email}
										</Form.Control.Feedback>
									</Col>
								</Form.Group>



								<Form.Group as={Row} controlId="validationFormik03">
									<Form.Label column sm={2}>
										Password
									</Form.Label>
									<Col sm={10}>
										<Form.Control value={values.password} onChange={handleChange} name="password" isInvalid={!!errors.password} type="password" placeholder="Password" />
										<Form.Control.Feedback type="invalid">
											{errors.password}
										</Form.Control.Feedback>
									</Col>
								</Form.Group>



								<Form.Group as={Row} controlId="validationFormik04">
									<Form.Label column sm={2}>
										Confirmation Password
									</Form.Label>
									<Col sm={10}>
										<Form.Control value={values.confirmationPassword} onChange={handleChange} name="confirmationPassword" isInvalid={!!errors.confirmationPassword} type="password" placeholder="Confirmation Password" />
										<Form.Control.Feedback type="invalid">
											{errors.confirmationPassword}
										</Form.Control.Feedback>
									</Col>
								</Form.Group>



								<Form.Group as={Row} controlId="validationFormik05">
									<Form.Label column sm={2}>
										firstname
									</Form.Label>
									<Col sm={10}>
										<Form.Control value={values.firstname} onChange={handleChange} name="firstname" isInvalid={!!errors.firstname} type="text" placeholder="name" />
										<Form.Control.Feedback type="invalid">
											{errors.firstname}
										</Form.Control.Feedback>
									</Col>
								</Form.Group>

								<Form.Group as={Row} controlId="validationFormik06">
									<Form.Label column sm={2}>
										lastname
									</Form.Label>
									<Col sm={10}>
										<Form.Control value={values.lastname} onChange={handleChange} name="lastname" isInvalid={!!errors.lastname} type="text" placeholder="Surname" />
										<Form.Control.Feedback type="invalid">
											{errors.lastname}
										</Form.Control.Feedback>
									</Col>
								</Form.Group>


								<Form.Group as={Row} controlId="validationFormik07">
									<Form.Label column sm={2}>
										Birthday Date:
									</Form.Label>
									<Col sm={10}>
										<Form.Control value={values.birthDate} onChange={handleChange} name="birthDate" isInvalid={!!errors.birthDate} type="Date" placeholder="birthDate" />
										<Form.Control.Feedback type="invalid">
											{errors.birthDate}
										</Form.Control.Feedback>
									</Col>
								</Form.Group>

								<Form.Group as={Row} controlId="validationFormik08">
									<Form.Label column sm={2}>
										Gender
									</Form.Label>
									<Col sm={10}>
										<div key={'column-radio'} className="mb-3">
											<Form.Check id="validationFormik08-Male" defaultChecked label={'male'} onChange={handleChange} value={'male'} name="gender" type="radio" />
											<Form.Check id="validationFormik08-Female" label={'Female'} value={'female'} onChange={handleChange} name="gender" type="radio" />
											<Form.Check id="validationFormik08-Other" label={'Other'} value={'other'} onChange={handleChange} name="gender" type="radio" />
										</div>


									</Col>
								</Form.Group>

							</Container>




							<Container className='grid-container' >

								<Form.Group as={Row} controlId="validationFormik09">
									<Form.Label column sm={2}>
										User Type
									</Form.Label>
									<Col sm={10}>
										<Field component="select" onChange={(val) => {
											setUserTypeModal(!userTypeModal);
											if (val.target.value === 'student')
												setFieldValue('student_id', '');
											else
												setFieldValue('student_id', '000000000000');
											handleChange(val);
										}} value={values.userType} name="userType">
											<option value={'student'}>Student</option>
											<option value={'librarian'}>Librarian</option>
										</Field>

									</Col>
								</Form.Group>

								{userTypeModal ?
									<Container>
										<Form.Group as={Row} controlId="validationFormik10">
											<Form.Label column sm={2}>
												Student Type
											</Form.Label>
											<Col sm={10}>
												<Field component="select" value={values.student_type} onChange={handleChange} name="student_type">
													<option value={'Undergraduate'}   >Undergraduate</option>
													<option value={'BSc'} >BSc</option>
													<option value={'Phd'} >Phd</option>
												</Field>

											</Col>
										</Form.Group>

										<Form.Group as={Row} controlId="validationFormik11">
											<Form.Label column sm={2}>
												Registration Number
											</Form.Label>
											<Col sm={10}>
												<Form.Control value={values.student_id} onChange={(val) => { errors.student_id = ' '; handleChange(val); }} name="student_id" isInvalid={!!errors.student_id} type="text" placeholder="Registration Number" />
												<Form.Control.Feedback type="invalid">
													{errors.student_id}
												</Form.Control.Feedback>

											</Col>
										</Form.Group>

										<Form.Group as={Row} controlId="validationFormik12">
											<Form.Label column sm={2}>
												Pass Starting Date
											</Form.Label>
											<Col sm={10}>
												<Form.Control value={values.student_id_from_date} onChange={handleChange} name="student_id_from_date" isInvalid={!!errors.student_id_from_date} type="Date" />
												<Form.Control.Feedback type="invalid">
													{errors.student_id_from_date}
												</Form.Control.Feedback>

											</Col>
										</Form.Group>


										<Form.Group as={Row} controlId="validationFormik13">
											<Form.Label column sm={2}>
												Pass End Date
											</Form.Label>
											<Col sm={10}>
												<Form.Control value={values.student_id_to_date} onChange={handleChange} name="student_id_to_date" isInvalid={!!errors.student_id_to_date} type="Date" />
												<Form.Control.Feedback type="invalid">
													{errors.student_id_to_date}
												</Form.Control.Feedback>

											</Col>
										</Form.Group>

										<Form.Group as={Row} controlId="validationFormik14">
											<Form.Label column sm={2}>
												Which University(Crete)
											</Form.Label>
											<Col sm={10}>
												<Field component="select" onChange={(val) => {
													handleChange(val);
												}} value={values.university} name="university">
													<option value={'UOC'}   >UOC</option>
													<option value={'TUC'} >TUC</option>
													<option value={'HELMEPA'} >HELMEPA</option>
												</Field>

											</Col>
										</Form.Group>



										<Form.Group as={Row} controlId="validationFormik15">
											<Form.Label column sm={2}>
												Which Department:
											</Form.Label>
											<Col sm={10}>
												<Form.Control value={values.department} onChange={handleChange} name="department" isInvalid={!!errors.department} type="text" placeholder="Department" />
												<Form.Control.Feedback type="invalid">
													{errors.department}
												</Form.Control.Feedback>

											</Col>
										</Form.Group>



									</Container>


									:
									<Container>
										<Form.Group as={Row} controlId="validationFormik16">
											<Form.Label column sm={2}>
												Library firstname
											</Form.Label>
											<Col sm={10}>
												<Form.Control value={values.libraryname} onChange={handleChange} name="libraryname" isInvalid={!!errors.libraryname} type="text" placeholder="Library Name" />
												<Form.Control.Feedback type="invalid">
													{errors.libraryname}
												</Form.Control.Feedback>

											</Col>
										</Form.Group>

										<Form.Group as={Row} controlId="validationFormik17">
											<Form.Label column sm={2}>
												Information and Schedule of Library
											</Form.Label>
											<Col sm={10}>
												<Form.Control value={values.libraryinfo} onChange={handleChange} name="libraryinfo" isInvalid={!!errors.libraryinfo} type="text" placeholder="Library Info" />
												<Form.Control.Feedback type="invalid">
													{errors.libraryinfo}
												</Form.Control.Feedback>

											</Col>
										</Form.Group>
									</Container>

								}

							</Container>


							<Container className='grid-container' >


								<Form.Group as={Row} controlId="validationFormik18">
									<Form.Label column sm={2}>
										Personal Site:
									</Form.Label>
									<Col sm={10}>
										<Form.Control value={values.personalpage} onChange={handleChange} name="personalpage" isInvalid={!!errors.personalpage} type="text" placeholder="Personal Site" />
										<Form.Control.Feedback type="invalid">
											{errors.personalpage}
										</Form.Control.Feedback>

									</Col>
								</Form.Group>


								<Form.Group as={Row} controlId="validationFormik19">
									<Form.Label column sm={2}>
										City:
									</Form.Label>
									<Col sm={10}>
										<Form.Control value={values.city} onChange={handleChange} name="city" isInvalid={!!errors.city} type="text" placeholder="City" />
										<Form.Control.Feedback type="invalid">
											{errors.city}
										</Form.Control.Feedback>

									</Col>
								</Form.Group>


								<Form.Group as={Row} controlId="validationFormik20">
									<Form.Label column sm={2}>
										Country:
									</Form.Label>
									<Col sm={10}>
										<Field component="select" name="country" onChange={handleChange} value={values.country}>

											<option value="AF">Afghanistan</option>
											<option value="AX">Aland Islands</option>
											<option value="AL">Albania</option>
											<option value="DZ">Algeria</option>
											<option value="AS">American Samoa</option>
											<option value="AD">Andorra</option>
											<option value="AO">Angola</option>
											<option value="AI">Anguilla</option>
											<option value="AQ">Antarctica</option>
											<option value="AG">Antigua and Barbuda</option>
											<option value="AR">Argentina</option>
											<option value="AM">Armenia</option>
											<option value="AW">Aruba</option>
											<option value="AU">Australia</option>
											<option value="AT">Austria</option>
											<option value="AZ">Azerbaijan</option>
											<option value="BS">Bahamas</option>
											<option value="BH">Bahrain</option>
											<option value="BD">Bangladesh</option>
											<option value="BB">Barbados</option>
											<option value="BY">Belarus</option>
											<option value="BE">Belgium</option>
											<option value="BZ">Belize</option>
											<option value="BJ">Benin</option>
											<option value="BM">Bermuda</option>
											<option value="BT">Bhutan</option>
											<option value="BO">Bolivia</option>
											<option value="BQ">Bonaire, Sint Eustatius and Saba</option>
											<option value="BA">Bosnia and Herzegovina</option>
											<option value="BW">Botswana</option>
											<option value="BV">Bouvet Island</option>
											<option value="BR">Brazil</option>
											<option value="IO">British Indian Ocean Territory</option>
											<option value="BN">Brunei Darussalam</option>
											<option value="BG">Bulgaria</option>
											<option value="BF">Burkina Faso</option>
											<option value="BI">Burundi</option>
											<option value="KH">Cambodia</option>
											<option value="CM">Cameroon</option>
											<option value="CA">Canada</option>
											<option value="CV">Cape Verde</option>
											<option value="KY">Cayman Islands</option>
											<option value="CF">Central African Republic</option>
											<option value="TD">Chad</option>
											<option value="CL">Chile</option>
											<option value="CN">China</option>
											<option value="CX">Christmas Island</option>
											<option value="CC">Cocos (Keeling) Islands</option>
											<option value="CO">Colombia</option>
											<option value="KM">Comoros</option>
											<option value="CG">Congo</option>
											<option value="CD">Congo, Democratic Republic of the Congo</option>
											<option value="CK">Cook Islands</option>
											<option value="CR">Costa Rica</option>
											<option value="CI">Cote DIvoire</option>
											<option value="HR">Croatia</option>
											<option value="CU">Cuba</option>
											<option value="CW">Curacao</option>
											<option value="CY">Cyprus</option>
											<option value="CZ">Czech Republic</option>
											<option value="DK">Denmark</option>
											<option value="DJ">Djibouti</option>
											<option value="DM">Dominica</option>
											<option value="DO">Dominican Republic</option>
											<option value="EC">Ecuador</option>
											<option value="EG">Egypt</option>
											<option value="SV">El Salvador</option>
											<option value="GQ">Equatorial Guinea</option>
											<option value="ER">Eritrea</option>
											<option value="EE">Estonia</option>
											<option value="ET">Ethiopia</option>
											<option value="FK">Falkland Islands (Malvinas)</option>
											<option value="FO">Faroe Islands</option>
											<option value="FJ">Fiji</option>
											<option value="FI">Finland</option>
											<option value="FR">France</option>
											<option value="GF">French Guiana</option>
											<option value="PF">French Polynesia</option>
											<option value="TF">French Southern Territories</option>
											<option value="GA">Gabon</option>
											<option value="GM">Gambia</option>
											<option value="GE">Georgia</option>
											<option value="DE">Germany</option>
											<option value="GH">Ghana</option>
											<option value="GI">Gibraltar</option>
											<option value="GR">Greece</option>
											<option value="GL">Greenland</option>
											<option value="GD">Grenada</option>
											<option value="GP">Guadeloupe</option>
											<option value="GU">Guam</option>
											<option value="GT">Guatemala</option>
											<option value="GG">Guernsey</option>
											<option value="GN">Guinea</option>
											<option value="GW">Guinea-Bissau</option>
											<option value="GY">Guyana</option>
											<option value="HT">Haiti</option>
											<option value="HM">Heard Island and Mcdonald Islands</option>
											<option value="VA">Holy See (Vatican City State)</option>
											<option value="HN">Honduras</option>
											<option value="HK">Hong Kong</option>
											<option value="HU">Hungary</option>
											<option value="IS">Iceland</option>
											<option value="IN">India</option>
											<option value="ID">Indonesia</option>
											<option value="IR">Iran, Islamic Republic of</option>
											<option value="IQ">Iraq</option>
											<option value="IE">Ireland</option>
											<option value="IM">Isle of Man</option>
											<option value="IL">Israel</option>
											<option value="IT">Italy</option>
											<option value="JM">Jamaica</option>
											<option value="JP">Japan</option>
											<option value="JE">Jersey</option>
											<option value="JO">Jordan</option>
											<option value="KZ">Kazakhstan</option>
											<option value="KE">Kenya</option>
											<option value="KI">Kiribati</option>
											<option value="KP">Korea, Democratic Peoples Republic of</option>
											<option value="KR">Korea, Republic of</option>
											<option value="XK">Kosovo</option>
											<option value="KW">Kuwait</option>
											<option value="KG">Kyrgyzstan</option>
											<option value="LA">Lao Peoples Democratic Republic</option>
											<option value="LV">Latvia</option>
											<option value="LB">Lebanon</option>
											<option value="LS">Lesotho</option>
											<option value="LR">Liberia</option>
											<option value="LY">Libyan Arab Jamahiriya</option>
											<option value="LI">Liechtenstein</option>
											<option value="LT">Lithuania</option>
											<option value="LU">Luxembourg</option>
											<option value="MO">Macao</option>
											<option value="MK">Macedonia, the sectioner Yugoslav Republic of</option>
											<option value="MG">Madagascar</option>
											<option value="MW">Malawi</option>
											<option value="MY">Malaysia</option>
											<option value="MV">Maldives</option>
											<option value="ML">Mali</option>
											<option value="MT">Malta</option>
											<option value="MH">Marshall Islands</option>
											<option value="MQ">Martinique</option>
											<option value="MR">Mauritania</option>
											<option value="MU">Mauritius</option>
											<option value="YT">Mayotte</option>
											<option value="MX">Mexico</option>
											<option value="FM">Micronesia, Federated States of</option>
											<option value="MD">Moldova, Republic of</option>
											<option value="MC">Monaco</option>
											<option value="MN">Mongolia</option>
											<option value="ME">Montenegro</option>
											<option value="MS">Montserrat</option>
											<option value="MA">Morocco</option>
											<option value="MZ">Mozambique</option>
											<option value="MM">Myanmar</option>
											<option value="NA">Namibia</option>
											<option value="NR">Nauru</option>
											<option value="NP">Nepal</option>
											<option value="NL">Netherlands</option>
											<option value="AN">Netherlands Antilles</option>
											<option value="NC">New Caledonia</option>
											<option value="NZ">New Zealand</option>
											<option value="NI">Nicaragua</option>
											<option value="NE">Niger</option>
											<option value="NG">Nigeria</option>
											<option value="NU">Niue</option>
											<option value="NF">Norfolk Island</option>
											<option value="MP">Northern Mariana Islands</option>
											<option value="NO">Norway</option>
											<option value="OM">Oman</option>
											<option value="PK">Pakistan</option>
											<option value="PW">Palau</option>
											<option value="PS">Palestinian Territory, Occupied</option>
											<option value="PA">Panama</option>
											<option value="PG">Papua New Guinea</option>
											<option value="PY">Paraguay</option>
											<option value="PE">Peru</option>
											<option value="PH">Philippines</option>
											<option value="PN">Pitcairn</option>
											<option value="PL">Poland</option>
											<option value="PT">Portugal</option>
											<option value="PR">Puerto Rico</option>
											<option value="QA">Qatar</option>
											<option value="RE">Reunion</option>
											<option value="RO">Romania</option>
											<option value="RU">Russian Federation</option>
											<option value="RW">Rwanda</option>
											<option value="BL">Saint Barthelemy</option>
											<option value="SH">Saint Helena</option>
											<option value="KN">Saint Kitts and Nevis</option>
											<option value="LC">Saint Lucia</option>
											<option value="MF">Saint Martin</option>
											<option value="PM">Saint Pierre and Miquelon</option>
											<option value="VC">Saint Vincent and the Grenadines</option>
											<option value="WS">Samoa</option>
											<option value="SM">San Marino</option>
											<option value="ST">Sao Tome and Principe</option>
											<option value="SA">Saudi Arabia</option>
											<option value="SN">Senegal</option>
											<option value="RS">Serbia</option>
											<option value="CS">Serbia and Montenegro</option>
											<option value="SC">Seychelles</option>
											<option value="SL">Sierra Leone</option>
											<option value="SG">Singapore</option>
											<option value="SX">Sint Maarten</option>
											<option value="SK">Slovakia</option>
											<option value="SI">Slovenia</option>
											<option value="SB">Solomon Islands</option>
											<option value="SO">Somalia</option>
											<option value="ZA">South Africa</option>
											<option value="GS">South Georgia and the South Sandwich Islands</option>
											<option value="SS">South Sudan</option>
											<option value="ES">Spain</option>
											<option value="LK">Sri Lanka</option>
											<option value="SD">Sudan</option>
											<option value="SR">Suriname</option>
											<option value="SJ">Svalbard and Jan Mayen</option>
											<option value="SZ">Swaziland</option>
											<option value="SE">Sweden</option>
											<option value="CH">Switzerland</option>
											<option value="SY">Syrian Arab Republic</option>
											<option value="TW">Taiwan, Province of China</option>
											<option value="TJ">Tajikistan</option>
											<option value="TZ">Tanzania, United Republic of</option>
											<option value="TH">Thailand</option>
											<option value="TL">Timor-Leste</option>
											<option value="TG">Togo</option>
											<option value="TK">Tokelau</option>
											<option value="TO">Tonga</option>
											<option value="TT">Trinidad and Tobago</option>
											<option value="TN">Tunisia</option>
											<option value="TR">Turkey</option>
											<option value="TM">Turkmenistan</option>
											<option value="TC">Turks and Caicos Islands</option>
											<option value="TV">Tuvalu</option>
											<option value="UG">Uganda</option>
											<option value="UA">Ukraine</option>
											<option value="AE">United Arab Emirates</option>
											<option value="GB">United Kingdom</option>
											<option value="US">United States</option>
											<option value="UM">United States Minor Outlying Islands</option>
											<option value="UY">Uruguay</option>
											<option value="UZ">Uzbekistan</option>
											<option value="VU">Vanuatu</option>
											<option value="VE">Venezuela</option>
											<option value="VN">Viet Nam</option>
											<option value="VG">Virgin Islands, British</option>
											<option value="VI">Virgin Islands, U.s.</option>
											<option value="WF">Wallis and Futuna</option>
											<option value="EH">Western Sahara</option>
											<option value="YE">Yemen</option>
											<option value="ZM">Zambia</option>
											<option value="ZW">Zimbabwe</option>
										</Field>
									</Col>
								</Form.Group>



								<Form.Group as={Row} controlId="validationFormik20">
									<Form.Label column sm={2}>
										Address of {userTypeModal ? 'Residence' : 'Library'}
									</Form.Label>
									<Col sm={10}>
										<Form.Control value={values.address} onChange={handleChange} name="address" isInvalid={!!errors.address} type="text" placeholder="Address" />
										<Form.Control.Feedback type="invalid">
											{errors.address}
										</Form.Control.Feedback>

									</Col>
								</Form.Group>


								<Form.Group as={Row} controlId="validationFormik21">
									<Form.Label column sm={2}>
										Phone
									</Form.Label>
									<Col sm={10}>
										<Form.Control value={values.telephone} onChange={handleChange} name="telephone" isInvalid={!!errors.telephone} type="text" placeholder="Telephone" />
										<Form.Control.Feedback type="invalid">
											{errors.telephone}
										</Form.Control.Feedback>

									</Col>
								</Form.Group>

								<Container>
									<Button onClick={() => {
										LocateMe(values.address, values.city, values.country);
									}}>Find me</Button>
									<br></br>
									<label>{missingFieldForMap} </label>
								</Container>

								{showMap ?
									<Container>
										<Map addressInformation={addressInformation} position={position} isMapVisible={showMap} disableMap={() => { setShowMap(false); }} />
									</Container>

									: null}


								<Modal
									show={showSubmitStatusModal}
									className="modal"
									onHide={() => { setShowSubmitStatusModal(false); }}
									style={{
										alignSelf: 'center',
									}}
									size='lg'
								>
									<Modal.Header>
										<Modal.Title>Register Status</Modal.Title>
									</Modal.Header>
									<Modal.Body>

										{submitStatusMessage}
									</Modal.Body>

								</Modal>

							</Container>



							<Button type="submit">Submit form</Button>


						</Form>
					)}
				</Formik>
			</Container>
		</Fragment >
	);
}