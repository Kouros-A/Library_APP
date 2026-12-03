/* eslint-disable react/prop-types */
import './App.css';
import React, { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Container } from 'react-bootstrap';
import { getIsLoggedIn, SStorage, SStorageKey, getUserType } from './Modules/StorageMgr';
import { BrowserRouter, Route, Routes, Navigate } from 'react-router-dom';
import HomeMainPage from './Components/HomeMainPage';
import RegisterPage from './Components/RegisterPage';
import EditStudentProfile from './Components/Student/StudentProfile';
import EditLibrarianProfile from './Components/Librarian/LibrarianProfile';
import SignInPage from './Components/SignInPage';
import BookList from './Components/Books/BookList';
import GuestInterface from './Components/GuestInterface';
import LibrarianInterface from './Components/Librarian/LibrarianInterface';
import StudentInterface from './Components/Student/StudentInterface';
import AddBook from './Components/AddBook';
import AddAvailability from './Components/Librarian/AddAvailability';
import BooksTable from './Components/Student/BooksTable';
import AdminDeleteUsers from './Components/Admin/AdminUsers';
import AdminSignIn from './Components/Admin/AdminSignIn';
import AdminInterface from './Components/Admin/AdminInterface';
import BorrowedBooks from './Components/Librarian/BorrowedBooks';
import StudentBorrowings from './Components/Student/StudentBorrowings';
import { Context, DEFAULT_CURRENT_LOCATION } from './Modules/Contexts';
import RequestedBooks from './Components/Librarian/RequestedBooks';



function App(): JSX.Element {

	const [isSignedIn, setIsSignedIn] = useState(false);
	const [rating, setStarRating] = useState(0);
	const [location, setLocation] = useState(DEFAULT_CURRENT_LOCATION);
	const login_status = getIsLoggedIn();
	const userType = getUserType();
	console.info(login_status);
	console.info(userType);
	console.info(rating);
	console.info(location);

	function PrivateRoute({ auth: { isAuthenticated }, children, navigateTo: { navigate } }) {
		return isAuthenticated || isSignedIn ? children : <Navigate to={navigate} />;
	}

	const updateAccount = () => {

		setIsSignedIn(true);
	};

	const updateStarRating = (rating: number) => {
		setStarRating(rating);
	};


	useEffect(() => { document.title = 'Library'; });


	return (
		<Context.Provider value={{ updateAccount, updateStarRating, rating, currentLocation: location, setLocation }}>
			<Container fluid className="app-container">
				<BrowserRouter>
					<Routes>
						<Route path='/'
							element={
								<HomeMainPage />

							}
						/>
						<Route path='/Register'
							element={<RegisterPage />}
						/>

						<Route
							path="/admin/home"
							element={
								<PrivateRoute auth={{ isAuthenticated: getIsLoggedIn() }} navigateTo={{ navigate: '/admin/SignIn' }} >
									<AdminInterface />
								</PrivateRoute>
							}
						/>
						<Route
							path="/admin/SignIn"

							element={
								<PrivateRoute auth={{ isAuthenticated: !login_status }} navigateTo={{ navigate: '/admin/home' }}>
									<AdminSignIn />
								</PrivateRoute>
							}
						/>

						<Route
							path="/Student/EditProfile"
							element={<EditStudentProfile />}
						/>

						<Route
							path="/Librarian/EditProfile"
							element={<EditLibrarianProfile />}
						/>

						<Route
							path="/SignIn"
							element={<SignInPage />}
						/>

						<Route
							path="/BookList"
							element={<BookList />}
						/>
						<Route
							path="/Guest"
							element={<GuestInterface />}
						/>

						<Route
							path="/Student"
							element={<StudentInterface />}
						/>
						<Route
							path='/Student/Borrowings'
							element={<StudentBorrowings />}
						/>

						<Route
							path="/Librarian"
							element={<LibrarianInterface />}
						/>

						<Route
							path="/Librarian/AddBook"
							element={<AddBook />}
						/>
						<Route
							path="/Librarian/AddAvailability"
							element={<AddAvailability />}
						/>
						<Route
							path='/Librarian/BorrowedBooks'
							element={<BorrowedBooks />}
						/>

						<Route
							path="/Student/BookList"
							element={<BooksTable />}
						/>
						<Route
							path="admin/users"
							element={<AdminDeleteUsers isAdmin={true} />}
						/>
						<Route path='/Librarian/RequestedBooks'
							element={<RequestedBooks />}
						/>
					</Routes>
				</BrowserRouter>
			</Container>
		</Context.Provider>
	);
}

export default App;
