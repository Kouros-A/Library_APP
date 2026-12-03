


export enum SStorageKey {
	/**
	 * Log-in status
	 * @Note (Not confirmed) 0 is logged out, 1 is logged in
	 * @Note This is still a string. Convert into number with '~~' when using.
	 */
	Login = 'Login',


	/**
	 * Doesn't seem to actually be the user id.
	 */
	UserID = 'userID',

	/**
	 * What is the user Type
	 */
	UserType = 'userType',

	/**
	 * 
	 */
	Username = 'username',
}


/**
 * Session Storage wrapper
 */
export class SStorage {
	
	public static get(key: SStorageKey): string | null | number {
		return sessionStorage.getItem(key);
	}

	public static set(key: SStorageKey, value: string): void {
		sessionStorage.setItem(key, value);
	}

	public static clear(key: SStorageKey): void {
		sessionStorage.removeItem(key);
	}
}





/**
 * Checks both local and session storage for the login status.
 * @returns The login status.
 */
export const getIsLoggedIn = (): boolean => {

	const sLogin = sessionStorage.getItem(SStorageKey.Login);

	

	return  sLogin === '1';
};

export const getUserType = () : string =>
{
	const sUserType = sessionStorage.getItem(SStorageKey.UserType);
	if(sUserType !== null)
		return sUserType;
	else
	{
		return 'guest';
	}

};