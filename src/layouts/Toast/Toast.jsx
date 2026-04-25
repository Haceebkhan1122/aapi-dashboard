import './toast.scss';
import Cookies from 'js-cookie';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const Toast = () => {
    const message = Cookies.get("message")

    const { pathname } = useLocation();

    return (
        <div className={pathname == "/" ? 'toast-wraper' : "d-none"}>
            <span> {message}  </span>
        </div>
    )
}

export default Toast;
