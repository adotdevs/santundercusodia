
 

import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const useApplyBodyStyles = () => {
    const location = useLocation();

    useEffect(() => {
        if (location.pathname === '/' || location.pathname === '/auth/login' || location.pathname === '/auth/signup' || location.pathname === '/dashboard') {
            document.body.style.margin = '0';
            document.body.style.backgroundColor = '#ffffff';
            document.body.style.overflowX = 'hidden';
        } else {
            document.body.removeAttribute('style');
        }
    }, [location.pathname]);
};

export default useApplyBodyStyles;

