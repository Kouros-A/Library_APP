
export interface StudentData {
    user_id:number,
    username:string,
    email:string,
    password:string,
    firstname:string,
    lastname:string,
    birthdate?:string,
    gender:string,
    country:string,
    city:string,
    address:string,
    student_type:string,
    student_id:string,
    student_id_from_date?:string,
    student_id_to_date?:string,
    university:string,
    department:string,
    lat:number,
    lon:number,
    telephone:string,
    personalpage:string,
}

export interface SignUpStudentData {
    username:string,
    email:string,
    password:string,
    firstname:string,
    lastname:string,
    birthdate?:string,
    gender:string,
    country:string,
    city:string,
    address:string,
    student_type:string,
    student_id:string,
    student_id_from_date?:string,
    student_id_to_date?:string,
    university:string,
    department:string,
    lat:number,
    lon:number,
    telephone:string,
    personalpage:string,
}

export interface SignInData {
    username:string,
    password:string,
}

export interface UserData{
    user_id:number,
    username:string,
    lastname:string,
}

export interface UserDeleteData{
    user_id:number,
    userType:string,
}

export interface StudentEditData {
    user_id:number,
    password:string,
    firstname:string,
    lastname:string,
    birthdate?:string,
    gender:string,
    country:string,
    city:string,
    address:string,
    student_type:string,
    telephone:string,
    personalpage:string,
}
export interface LibrarianEditData {
    library_id:number,
    password:string,
    firstname:string,
    lastname:string,
    birthdate?:string,
    gender:string,
    country:string,
    city:string,
    address:string,
    telephone:string,
    libraryname:string,
    libraryinfo:string,
    personalpage:string,
}

export interface SignIn {
    username:string,
    password:string,
}

export interface SignInResponseStudent {
	hasError: boolean,
    user_id:number,
	message: string,
    lat:number,
    lon:number,
}

export interface SignInResponseLibrarian{
	hasError: boolean,
    library_id:number,
	message: string;
}

export interface LibrarianData {
    library_id:number,
    username:string,
    email:string,
    password:string,
    firstname:string,
    lastname:string,
    birthdate?:string,
    gender:string,
    country:string,
    city:string,
    address:string,
    libraryname:string,
    libraryinfo:string,
    lat:number,
    lon:number,
    telephone:string,
    personalpage:string,
}

export interface SignUpLibrarianData {
    username:string,
    email:string,
    password:string,
    firstname:string,
    lastname:string,
    birthdate?:string,
    gender:string,
    country:string,
    city:string,
    address:string,
    libraryname:string,
    libraryinfo:string,
    lat:number,
    lon:number,
    telephone:string,
    personalpage:string,
}

export interface BorrowingTableData {
    borrowing_id:number,
    bookcopy_id:number,
    user_id:number,
    fromdate?:string,
    todate?:string,
    status:string,
}

export interface ReviewTableData {
    review_id:number,
    user_id:number,
    isbn:string,
    reviewText:string,
    reviewScore:number,
}

export interface BooksTableData {
    isbn:string,
    title:string,
    authors:string,
    genre:string,
    pages:number,
    publicationyear:number,
    url:string,
    photo:string,
}
export interface BookExistsData {
    isbn:string,
}
export interface SignedUserData {
    username:string,
}

export interface BooksInLibraryData {
    isbn:string,
    library_id:number,
    available:string,
}

export interface AdminMessageTableData {
    message_id:number,
    message:string,
    date?:string,
}

export interface SignUpResponse {
	hasError: boolean;
	message: string;
}

export interface AlreadyRegisteredResponse {
	hasError: boolean;
	message: string;
}

export interface BookByLibrary
{
    library_name: string,
    count: number,
}
export interface BookByLibraryWithId
{
    library_id: number,
    count: number,
}

export interface BookByGenre
{
    genre: string,
    count: number,
}

export interface StudentByType
{
    student_type:string,
    count: number,
}

export interface StatsType
{
    name: string,
    value: number,
}

export interface BookFilters
{
    genre: string,
    title: string,
    authors: string,
    numberOfPages:number[],
    fromPublicationYear: string,
    toPublicationYear:string,
}

export interface BookBorrowedOrReturned
{
    user_id: number,
    username:string,
    isbn:string,
    title:string,
    status:string,
    firstname:string,
    lastname:string,
    university:string,
    email:string,
    telephone:string,
    
}

export interface BookBorrowedOrReturnedProps {
		librarianId: number;
}

export interface BookBorrowedOrSuccess
{
    title:string,
    isbn:string,
    status:string,
    fromdate:string,
    todate:string,
    libraryname:string,


}

export interface RequestedBooksType
{
    borrowing_id: number,
    user_id: number,
    username:string,
    isbn:string,
    title:string,

    available:string,

}

export interface AvailableLibrariesType
{
    libraryname:string,
    libraryinfo:string,
    telephone:string,
    personalpage:string,
    lat:number,
    lon:number,
}


