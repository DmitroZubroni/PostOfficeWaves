import Header from "../component/Header.jsx";
import SetEmployee from "../component/func/admin/setEmployee.jsx";
import SetPostOfficeId from "../component/func/postal/sendPostal.jsx";

const Admin = () => {
    return (
        <div>
            <Header/>
            <SetEmployee/>
            <SetPostOfficeId/>
        </div>
    )
}
export default Admin