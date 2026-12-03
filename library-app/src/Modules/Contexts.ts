import React from 'react';
import {StatsType,BookByGenre,BookByLibrary,StudentByType, StudentEditData, LibrarianEditData } from './ServerTypes';

export interface Coords {
	lat:number,
	lon:number,
}
/**
 * Should only be used as default value
 */
export const DEFAULT_CURRENT_LOCATION: Coords = {
	lat: 35.3271808,
	lon: 25.15347999343,
};

export const Context = React.createContext({
	//updateStudent: (data: StudentEditData, callback: (success: boolean) => void) =>console.info(data),
	//updateLibrarian: (data: LibrarianEditData, callback: (success: boolean) => void) =>console.info(data),
	updateAccount: () => console.info('Admin Account'),
	updateStarRating: (rating:number) => console.info('Star Rating'),
	rating: 0,
	currentLocation:DEFAULT_CURRENT_LOCATION,
	setLocation:(newCoords:Coords) => console.info(newCoords),

});





export const DEFAULT_BOOKS_BY_GENRE:BookByGenre[] = [];
export const DEFAULT_BOOK_BY_GENRE = 
{
	genre: '',
	count:0,
};

export const DEFAULT_BOOKS_BY_LIBRARY:BookByLibrary[] = [];
export const DEFAULT_BOOK_BY_LIBRARY = 
{
	library_name: '',
	count:0,
};

export const DEFAULT_STUDENTS_BY_TYPE:StudentByType[] = [];
export const DEFAULT_STUDENT_BY_TYPE = 
{
	student_type: '',
	count:0,
};
export const DEFAULT_STATS:StatsType[] = [];
export const DEFAULT_STAT = 
{
	name: '',
	value:0,
};
