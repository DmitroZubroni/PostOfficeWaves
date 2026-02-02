import Header from "../component/Header.jsx";
import {useContext} from "react";
import {AttlantContext} from "../../core/context/Context.jsx";
import Autorization from "../component/reg/Autorization.jsx";
import Registration from "../component/func/registration.jsx";
import SetPersonInfo from "../component/func/setPersonInfo.jsx";
import SendPostal from "../component/func/postal/sendPostal.jsx";
import GetPostal from "../component/func/postal/getPostal.jsx";
import RefusePostal from "../component/func/postal/refusePostal.jsx";
import SendTransfer from "../component/func/transfer/sendTransfer.jsx";
import GetTransfer from "../component/func/transfer/getTransfer.jsx";
import RefuseTransfer from "../component/func/transfer/refuseTransfer.jsx";

const Person = () => {

    const {isAuthorized} = useContext(AttlantContext)

    return (
        <div>
            <Header/>
            {
                isAuthorized === false ?
                    <>
                        <Autorization/>

                    </> :
                    <>
                        <Registration/>
                        <SetPersonInfo/>
                        <hr/>
                        <SendPostal/>
                        <GetPostal/>
                        <RefusePostal/>
                        <hr/>
                        <SendTransfer/>
                        <GetTransfer/>
                        <RefuseTransfer/>
                    </>
            }
        </div>
    )
}
export default Person
