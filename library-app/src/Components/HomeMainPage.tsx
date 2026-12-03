
import React, { useState } from 'react';
import RegisterPage from './RegisterPage';
import HomePage from './HomePage';


export enum HomePages
{
    Home = 'Home',
    Register = 'Register',
}

const PageComponents: {[index in HomePages]: () => JSX.Element} = 
{
	[HomePages.Home]: HomePage,
	[HomePages.Register]: RegisterPage,
};

export const HomePageContext = React.createContext({
	currentPage:HomePages.Home,

	history: [HomePages.Home],

	navigateTo: (page: HomePages) => console.info(page),

	back: () => console.info('back'),
});


export default function HomeMainPage(): JSX.Element

{
	const [history,setHistory] = useState([HomePages.Home]);
	const currentPage = history[history.length - 1];
	const Page = PageComponents[currentPage];
    
	return <HomePageContext.Provider value={{ 
		history,currentPage,
        
		navigateTo: (page) =>
		{
			setHistory([...history,page]);
		},
		back: () =>
		{
			setHistory(history.slice(0,-1));
		},
	}}>

		<Page/>
		
	</HomePageContext.Provider>;
    
}