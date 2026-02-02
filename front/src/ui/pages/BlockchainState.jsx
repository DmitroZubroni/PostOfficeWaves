import Admin from "./Admin.jsx";
import {useEffect, useState} from "react";
import {Button, Table} from "react-bootstrap";
import Header from "../component/Header.jsx";

const BlockchainState = () => {
    const [state, setState] = useState([])


    const loadData = async () => {
        await fetch("http://localhost:6882/contracts/9WUwrvEUUZGbP5Fda3SWbEPYUnm6qKCwu5f9v1pjyw7i")
        .then(res => res.json())
        .then(data => {setState(data)})
            .catch(err => console.log(err));
        console.log("update")
    }

    useEffect(() => {
        loadData()
    },[])

    return (
        <div>
            <Header/>
            <div>
                <Button onClick={loadData} className="container"> обноваит данные </Button>
                <Table className="table">
                    <thead>
                    <tr>
                        <th> key </th>
                        <th> Value </th>
                    </tr>

                    </thead>
                    <tbody>
                    {
                        state.map((item, index) => (
                            <tr key={index}>
                                <th> {item.key} </th>
                                <th> {item.value} </th>
                            </tr>
                        ))
                    }
                    </tbody>
                </Table>

            </div>
        </div>

    )
}
export default BlockchainState