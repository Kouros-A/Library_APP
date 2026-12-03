export const DBconfig = {
	host: 'localhost',
	user: 'root',
	password: '',
	database: 'HY359_2022',
};

/**
 * @param {number} errCode The error code to display. default: 0
 * @param {string} errMsg The error message to display. default: 'Internal Server Error'
 */
export const getErrorJsonResponse = (
	hasError = 0,
	message = 'Internal Server Error'
) => {
	if (!(hasError >= 0)) hasError = 0;

	return {
		error: {
			hasError,
			message,
		},
	};
};

export const isMissingData = (...args) =>
	args.some((arg) => arg === undefined || arg === null);
