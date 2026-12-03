import axios, { AxiosError, AxiosResponse } from 'axios';
import { Coords } from './Contexts';
import { BookBorrowedOrSuccess,BookBorrowedOrReturnedProps,BookBorrowedOrReturned,UserData, BookFilters, BookByGenre, StudentByType, BookByLibrary, BookExistsData, SignedUserData, BooksInLibraryData, LibrarianData, StudentData, BookByLibraryWithId, SignUpResponse, SignInResponseStudent, SignInResponseLibrarian, BooksTableData, LibrarianEditData, SignInData, StudentEditData, SignUpLibrarianData, SignUpStudentData, UserDeleteData, RequestedBooksType, AvailableLibrariesType } from './ServerTypes';

const STUDENT_EDIT_DATA_ENDPOINT = 'http://localhost:3003/profile/student/edit';
const STUDENT_SIGNUP_ENDPOINT = 'http://localhost:3003/student/signup';
const LIBRARIAN_SIGNUP_ENDPOINT = 'http://localhost:3003/librarian/signup';

const LIBRARIAN_EDIT_DATA_ENDPOINT = 'http://localhost:3003/profile/librarian/edit';
const BOOKS_ENDPOINT = 'http://localhost:3003/books';
const SIGN_IN_ENDPOINT_STUDENT = 'http://localhost:3003/profile/student/signin';
const SIGN_IN_ENDPOINT_LIBRARIAN = 'http://localhost:3003/profile/librarian/signin';

const BOOKS_BY_LIBRARY_ENDPOINT = 'http://localhost:3003/stats/booksByLibrary';
const BOOKS_BY_GENRE_ENDPOINT = 'http://localhost:3003/stats/booksByGenre';
const STUDENTS_BY_TYPE_ENDPOINT = 'http://localhost:3003/stats/studentsByType';
const LIBRARY_NAMES_WITH_IDS_ENDPOINT = 'http://localhost:3003/stats/libraryNamesWithIds';

const GET_BOOKS_ENDPOINT = 'http://localhost:3003/books';
const GET_LOGGED_STUDENT_ENDPOINT = 'http://localhost:3003/profile/loggedStudent';
const GET_LOGGED_LIBRARIAN_ENDPOINT = 'http://localhost:3003/profile/loggedLibrarian';
const NEW_BOOK_ENDPOINT = 'http://localhost:3003/books/add';
const BOOK_EXISTANCE_ENDPOINT = 'http://localhost:3003/books/exists';
const ADD_AVAILABILTY_BOOK_TO_LIBRARY_ENDPOINT = 'http://localhost:3003/booksinlibraries/addToLibrary';
const GET_BOOKS_WITH_FILTERS_ENDPOINT = 'http://localhost:3003/books/filters';
const DELETE_USER_ENDPOINT = 'http://localhost:3003/admin/deleteUser';
const GET_STUDENTS_ENDPOINT = 'http://localhost:3003/admin/students';
const GET_LIBRARIANS_ENDPOINT = 'http://localhost:3003/admin/librarians';
const GET_RETURNED_OR_BORROWED_BOOKS_ENDPOINT = 'http://localhost:3003/books/borrowedOrReturned';
const GET_COMPLETED_OR_BORROWED_USER_ENDPOINT = 'http://localhost:3003/books/successORborrowed';
const POST_REVIEW_MESSAGE_ENDPOINT = 'http://localhost:3003/reviews/review';
const GET_REQUESTED_BOOKS_WITH_LIBRARY_WITH_ID_ENDPOINT = 'http://localhost:3003/borrowing/requested';
const GET_APPROVE_REQUEST_ENDPOINT = 'http://localhost:3003/borrowing/approve';
const GET_AVAILABLE_LIBRARIES_ENDPOINT = 'http://localhost:3003/books/availableLibraries';


export const useServer = () => {



	const postStudentEdit = (data: StudentEditData, callback: (success: boolean) => void) => {

		axios.post(STUDENT_EDIT_DATA_ENDPOINT, data).then(() => callback(true))
			.catch((error: AxiosError) => {

				callback(false);

				console.log(error.message);
			});
	};

	// eslint-disable-next-line @typescript-eslint/no-empty-function
	const postSignUpStudentAsync = (signUpStudentData: SignUpStudentData, successCallback: (res: SignUpResponse) => void, failureCallback: () => void = () => { }) => {
		axios.post(STUDENT_SIGNUP_ENDPOINT, signUpStudentData)
			.then((res) => {
				const resData = res.data as SignUpResponse;
				console.info(res.data);
				successCallback(resData);
			}).catch((err) => {

				console.error('Unexpected error posting sign up information', err);
				failureCallback();
			});
	};

	const postLibrarianEdit = (data: LibrarianEditData, callback: (success: boolean) => void) => {

		axios.post(LIBRARIAN_EDIT_DATA_ENDPOINT, data).then(() => callback(true))
			.catch((error: AxiosError) => {

				callback(false);

				console.log(error.message);
			});
	};

	const postSignInStudent = (signInData: SignInData, successCallback: (res: SignInResponseStudent) => void, failureCallback: (err: any) => void) => {

		axios.post(SIGN_IN_ENDPOINT_STUDENT, signInData)
			.then((res) => {
				const resData = res.data as SignInResponseStudent;

				resData.hasError ? console.warn(resData.message) : null;

				successCallback(resData);
			})
			.catch((err) => {
				console.error('Unexpected error posting sign in information', err);
				failureCallback(err);
			});
	};

	// eslint-disable-next-line @typescript-eslint/no-empty-function
	const postSignUpLibrarianAsync = (signUpLibrarianData: SignUpLibrarianData, successCallback: (res: SignUpResponse) => void, failureCallback: () => void = () => { }) => {
		axios.post(LIBRARIAN_SIGNUP_ENDPOINT, signUpLibrarianData)
			.then((res) => {
				const resData = res.data as SignUpResponse;
				successCallback(resData);
			})
			.catch((err) => {
				console.error('Unexpected error posting sign in information', err);
				failureCallback();
			});
	};

	// eslint-disable-next-line @typescript-eslint/no-empty-function
	const postSignInLibrarian = (signInData: SignInData, successCallback: (res: SignInResponseLibrarian) => void, failureCallback: (err: any) => void = () => { }) => {

		axios.post(SIGN_IN_ENDPOINT_LIBRARIAN, signInData)
			.then((res) => {
				const resData = res.data as SignInResponseLibrarian;

				resData.hasError ? console.warn(resData.message) : null;

				successCallback(resData);
			}).catch((err) => {

				console.error('Unexpected error posting sign up information', err);
				failureCallback(err);
			});
	};



	const postBooks = () => {

		axios.post(BOOKS_ENDPOINT)
			.then((res) => {
				const resData = res.data as BooksTableData;
			})
			.catch((err) => {
				console.error('Unexpected error posting sign in information', err);

			});

	};

	// eslint-disable-next-line @typescript-eslint/no-empty-function
	const getBooksByLibrary = async (successCallback: (resData: BookByLibraryWithId[]) => void, failureCallback = () => { }) => {
		axios.get(BOOKS_BY_LIBRARY_ENDPOINT)
			.then((res) => {
				const resData = res.data as BookByLibraryWithId[];
				successCallback(resData);
				return resData;
			},
			).catch((err) => {
				console.error('Unexpected error get BooksByLibrary', err);

			});
	};


	// eslint-disable-next-line @typescript-eslint/no-empty-function
	const getBooksByGenre = async (successCallback: (resData: BookByGenre[]) => void, failureCallback = () => { }) => {
		axios.get(BOOKS_BY_GENRE_ENDPOINT)
			.then((res) => {
				const resData = res.data as BookByGenre[];
				successCallback(resData);
				return resData;
			},
			).catch((err) => {
				console.error('Unexpected error get BooksByGenre', err);

			});
	};


	// eslint-disable-next-line @typescript-eslint/no-empty-function
	const getStudentsByType = async (successCallback: (resData: StudentByType[]) => void, failureCallback = () => { }) => {
		axios.get(STUDENTS_BY_TYPE_ENDPOINT)
			.then((res) => {
				const resData = res.data as StudentByType[];
				successCallback(resData);
				return resData;
			},
			).catch((err) => {
				console.error('Unexpected error get BooksByGenre', err);

			});
	};

	// eslint-disable-next-line @typescript-eslint/no-empty-function
	const getLibraryNamesWithId = async (ids: number[], successCallback: (resData: { username: string }[]) => void, failureCallback = () => { }) => {
		axios.post(LIBRARY_NAMES_WITH_IDS_ENDPOINT, ids)
			.then((res) => {
				const resData = res.data as { username: string }[];
				successCallback(resData);
				return resData;
			},
			).catch((err) => {
				console.error('Unexpected error get LibraryNamesWithIds', err);

			});
	};




	const getLoggedStudent = (signedInData: SignedUserData, successCallBack: (studentData: StudentData) => void): StudentData | void => {
		axios.post(GET_LOGGED_STUDENT_ENDPOINT, signedInData)
			.then((res) => {
				console.info('fetched logged student');
				const resData = res.data as StudentData;
				successCallBack(resData);
				return resData;
			})
			.catch((err) => console.error(err));
	};
	const getLoggedLibrarian = (signedInData: SignedUserData, successCallBack: (studentData: LibrarianData) => void): LibrarianData | void => {
		axios.post(GET_LOGGED_LIBRARIAN_ENDPOINT, signedInData)
			.then((res) => {
				console.info('fetched logged librarian');
				const resData = res.data as LibrarianData;
				successCallBack(resData);
				return resData;
			})
			.catch((err) => console.error(err));
	};

	// eslint-disable-next-line @typescript-eslint/no-empty-function
	const postNewBook = (bookData: BooksTableData, successCallback: (res: any) => void = () => { }) => {

		axios.post(NEW_BOOK_ENDPOINT, bookData)
			.then((res) => {
				const resData = res.data as any;

				resData.hasError ? console.warn(resData.message) : null;

				successCallback(resData);
			})
			.catch((err) => {
				console.error('Unexpected error posting new book information', err);
			});
	};

	// eslint-disable-next-line @typescript-eslint/no-empty-function
	const postBookExists = (BookData: BookExistsData, successCallback: (res: any) => void = () => { }) => {
		axios.post(BOOK_EXISTANCE_ENDPOINT, BookData)
			.then((res) => {
				const resData = res.data as any;

				resData.hasError ? console.warn(resData.message) : null;

				successCallback(resData);
			},
			).catch((err) => {
				console.error('Unexpected error posting book information', err);
			});

	};

	// eslint-disable-next-line @typescript-eslint/no-empty-function
	const postBookAvailabilty = (bookInLibData: BooksInLibraryData, successCallback: (res: any) => void = () => { }) => {
		axios.post(ADD_AVAILABILTY_BOOK_TO_LIBRARY_ENDPOINT, bookInLibData)
			.then((res) => {
				const resData = res.data as any;

				resData.hasError ? console.warn(resData.message) : null;

				successCallback(resData);
			},
			).catch((err) => {
				console.error('Unexpected error posting book availability', err);
			});

	};

	const getBooks = (successCallBack: (booksInfo: BooksTableData[]) => void): BooksTableData[] | void => {
		axios.post(GET_BOOKS_ENDPOINT)
			.then((res) => {
				console.info('fetched books');
				const resData = res.data as BooksTableData[];
				successCallBack(resData);
				return resData;
			})
			.catch((err) => console.error(err));
	};

	
	const getReturnedOrBorrowedBooks = (library_id:BookBorrowedOrReturnedProps,successCallBack: (booksInfo: BookBorrowedOrReturned[]) => void): BookBorrowedOrReturned[] | void => {
		axios.post(GET_RETURNED_OR_BORROWED_BOOKS_ENDPOINT,library_id)
			.then((res) => {
				console.info('fetched borrowd or returned ids books');
				const resData = res.data as BookBorrowedOrReturned[];
				successCallBack(resData);
				return resData;
			})
			.catch((err) => console.error(err));
	};

	interface BookBorrowedOrSuccessProps {
		id:number
	}
	const getSuccessORBorrowedWithUserId = (user_id:BookBorrowedOrSuccessProps,successCallBack: (booksInfo: BookBorrowedOrSuccess[]) => void): BookBorrowedOrSuccess[] | void => {
		axios.post(GET_COMPLETED_OR_BORROWED_USER_ENDPOINT,user_id)
			.then((res) => {
				console.info('fetched borrowd or success with user ids books');
				const resData = res.data as BookBorrowedOrSuccess[];
				console.info(resData);
				successCallBack(resData);
				return resData;
			})
			.catch((err) => console.error(err));
	};




	const getBooksWithFilters = (bookFilters: BookFilters, successCallBack: (booksInfo: BooksTableData[]) => void): BooksTableData[] | void => {
		axios.post(GET_BOOKS_WITH_FILTERS_ENDPOINT, bookFilters)
			.then((res) => {
				console.info('fetched books');
				const resData = res.data as BooksTableData[];
				successCallBack(resData);
				return resData;
			})
			.catch((err) => console.error(err));
	};

	const getStudents = (successCallBack: (studentsInfo: StudentData[]) => void): StudentData[] | void => {

		axios.get(GET_STUDENTS_ENDPOINT)
			.then((res) => {
				console.info('fetched students');
				const resData = res.data as StudentData[];
				successCallBack(resData);
				return resData;
			})
			.catch((err) => console.error(err));
	};

	const getLibrarians = (successCallBack: (librariansInfo: LibrarianData[]) => void): LibrarianData[] | void => {
		axios.get(GET_LIBRARIANS_ENDPOINT)
			.then((res) => {
				console.info('fetched librarians');
				const resData = res.data as LibrarianData[];
				successCallBack(resData);
				return resData;
			})
			.catch((err) => console.error(err));
	};


	// eslint-disable-next-line @typescript-eslint/no-empty-function
	const deleteUser = (userDeleteData: UserDeleteData, successCallback: (res: any) => void = () => { }) => {
		axios.delete(DELETE_USER_ENDPOINT, { data: userDeleteData })
			.then((res) => {
				const resData = res.data as any;

				resData.hasError ? console.warn(resData.message) : null;

				successCallback(resData);
			})
			.catch((err) => {
				console.error('Unexpected error deleting user', err);
			},
			);
	};

	interface ReviewMessageProps {
	userID: number,
	isbn:string,
	message: string
	score:number,
	}

	// eslint-disable-next-line @typescript-eslint/no-empty-function
	const postReviewMessage = (props:ReviewMessageProps,successCallBack:(res:any) => void = () => {}) => {

		axios.post(POST_REVIEW_MESSAGE_ENDPOINT,props)
			.then((res)=> {
				const resData = res.data as any;
				console.info('Review Send');
				successCallBack(res.data);
			})
			.catch ( (err) => {
				console.error('error sending review',err);
			});
	};

	interface RequestedBooksProps
	{
		id:number
	}

	// eslint-disable-next-line @typescript-eslint/no-empty-function
	const getRequestedBooks = (props:RequestedBooksProps,successCallBack:(res:RequestedBooksType[]) => void ) => {

		axios.post(GET_REQUESTED_BOOKS_WITH_LIBRARY_WITH_ID_ENDPOINT,props)
			.then((res)=> {
				const resData = res.data as RequestedBooksType[];
				console.info('Get Requested Books of library id ');
				successCallBack(res.data);
			})
			.catch ( (err) => {
				console.error('error sending review',err);
			});
	};

	interface ApproveRequestedProps
	{
		id:number,
	}
	// eslint-disable-next-line @typescript-eslint/no-empty-function
	const postApproveRequest = (props:ApproveRequestedProps,successCallBack:(res:any) => void ) => {

		axios.post(GET_APPROVE_REQUEST_ENDPOINT,props)
			.then((res)=> {
				const resData = res.data as any;
				console.info('post Approve Request');
				successCallBack(res.data);
			})
			.catch ( (err) => {
				console.error('error sending review',err);
			});
	};

	interface GetLibrariesThatHaveAvailableBookProps
	{
		isbn:string,
	}
	// eslint-disable-next-line @typescript-eslint/no-empty-function
	const getLibrariesThatHaveAvailableBook= (props:GetLibrariesThatHaveAvailableBookProps,successCallBack:(res:AvailableLibrariesType[]) => void ) => {

		axios.post(GET_AVAILABLE_LIBRARIES_ENDPOINT,props)
			.then((res)=> {
				const resData = res.data as AvailableLibrariesType[];
				console.info('Available libraries');
				successCallBack(res.data);
			})
			.catch ( (err) => {
				console.error('error sending review',err);
			});
	};

	
	const distanceMatrix = (origin:string,destination:string,successCallBack:(res:AxiosResponse<any, any>)=>void)  =>  
	{
		console.info(origin);
		console.info(destination);
		const options = {
			method: 'GET',
			url: 'https://trueway-matrix.p.rapidapi.com/CalculateDrivingMatrix',
			params: {
				origins: origin,
				destinations: destination,
			},
			headers: {
				'X-RapidAPI-Key': '824f576933msh2a10e5ccda5aaf7p163ffbjsn3276ca73d51e',
				'X-RapidAPI-Host': 'trueway-matrix.p.rapidapi.com',
			},
		};

		axios.request(options).then(function (response) {

			successCallBack(response);
		}).catch(function (error) {
			console.error(error);
		});

	};


	return {
		postStudentEdit,
		postSignUpStudentAsync,
		postSignUpLibrarianAsync,
		postBooks,
		postSignInLibrarian,
		postLibrarianEdit,
		postSignInStudent,
		getBooksByGenre,
		getBooksByLibrary,
		getStudentsByType,
		getLibraryNamesWithId,
		postBookAvailabilty,
		postBookExists,
		postNewBook,
		getLoggedLibrarian,
		getLoggedStudent,
		getBooks,
		getBooksWithFilters,
		getStudents,
		getLibrarians,
		deleteUser,
		getReturnedOrBorrowedBooks,
		getSuccessORBorrowedWithUserId,
		postReviewMessage,
		getRequestedBooks,
		postApproveRequest,
		getLibrariesThatHaveAvailableBook,
		distanceMatrix,
	};


};
