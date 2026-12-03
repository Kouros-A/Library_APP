
enum Environment {
    Dev ='dev',
    Prod = 'prod',
}

const CLIENT_ENV = Environment.Prod;

export class Stage 
{

	// eslint-disable-next-line @typescript-eslint/ban-ts-comment
	// @ts-ignore
	public static getIsDev() { return CLIENT_ENV === Environment.Dev;} 
    
}


