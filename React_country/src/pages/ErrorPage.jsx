import { NavLink, useRouteError } from "react-router-dom"

export const ErrorPage = () =>{
    const error  = useRouteError();
    return (
        <>
        <h1>Opps! an Error Occureed.</h1>
            {error && <p>{error.data}</p>}
            <NavLink to="/">
                <button>
                    Go Home
                </button>
            </NavLink>
        </>
    );
}