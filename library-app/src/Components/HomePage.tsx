/* eslint-disable indent */
import React from 'react';
import GuestInterface from './GuestInterface';
import LibrarianInterface from './Librarian/LibrarianInterface';
import StudentInterface from './Student/StudentInterface';
import { SStorage, SStorageKey } from '../Modules/StorageMgr';

export default function HomePage(): JSX.Element {

	const userType = SStorage.get(SStorageKey.UserType);

	switch (userType) {
		case 'librarian':
			return (
				<LibrarianInterface />
			);
		case 'student':
			return (
				<StudentInterface />
			);
		default:
			return (
				<GuestInterface />
			);
	}

}