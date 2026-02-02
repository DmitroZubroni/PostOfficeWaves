import {Link} from "react-router-dom";
import {useContext} from "react";
import {AttlantContext} from "../../core/context/Context.jsx";

const Header = () => {

    const {isAuthorized, logout} = useContext(AttlantContext);

    return (
        <div className="navbar" style={{backgroundColor: '#8a4efc', color: 'white'}}>
            <h2> профессионалы 2026 </h2>
            {
                isAuthorized === false ?
                    <>
                        <Link className="navbar-brand" to="/" style={{color:"white"}}> авторизуйтесь</Link>
                    </> :
                    <>

                        <Link className="btn" style={{color:"white"}} to="/blockchain">стэйт блокчейна </Link>
                        <Link className="btn" style={{color:"white"}} to="/admin"> админ </Link>
                        <Link className="btn" style={{color:"white"}} to="/employee"> сотрудник</Link>
                        <Link className="btn" style={{color:"white"}} to="/"> отправление </Link>
                        <Link className="btn btn-primary" to="/" onClick={logout}> logout </Link>

                    </>
            }

        </div>
    )
}
export default Header;