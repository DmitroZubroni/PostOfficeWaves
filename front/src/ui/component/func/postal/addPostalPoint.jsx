import React, {useContext, useState} from 'react';
import { Form, Button, Card } from 'react-bootstrap';
import {AttlantContext} from "../../../../core/context/Context.jsx";

const AddPostalPoint = () => {

    const [employeeAddress, setEmployeeAddress] = useState('');
    const [postOfficeId, setPostOfficeId] = useState('');
    const [weight, setWeight] = useState('');

    const {sender, senderPublicKey, node} = useContext(AttlantContext)


    const handleRegister = async () => {

        const body = {
            type: 104,
            version: 2,
            sender: sender,
            password: senderPublicKey,
            contractId: '9WUwrvEUUZGbP5Fda3SWbEPYUnm6qKCwu5f9v1pjyw7i',
            params: [
                { type: "string", key: "action", value: "addPostalPoint" },
                { type: "string", key: "employeeAddress", value: employeeAddress },
                { type: "string", key: "postOfficeId", value: postOfficeId },
                { type: "string", key: "weight", value: weight },
            ],
            fee: 100000,
            contractVersion: 1,
            timestamp: Date.now()
        };

        try {
            const response = await fetch(node, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-API-Key': 'we'
                },
                body: JSON.stringify(body)
            });
            const result = await response.json();
            alert('Успешно!: ' + result);
        } catch (error) {
            alert('Ошибка: ' + error.message);
        }
    };

    return (
        <div>
            <Card className="container">
                <h5> записать данные о транзите </h5>
                <Form.Control
                    className="mb-2"
                    placeholder="адрес сотрудника"
                    onChange={e => setEmployeeAddress(e.target.value)}
                />
                <Form.Control
                    className="mb-2"
                    placeholder="айди отделения"
                    onChange={e => setPostOfficeId(e.target.value)}
                />

                <Form.Control
                    className="mb-2"
                    placeholder="вес посылки"
                    onChange={e => setWeight(e.target.value)}
                />

                <Button variant="primary" onClick={handleRegister}>
                    записать
                </Button>
            </Card>

        </div>

    );
}

export default AddPostalPoint;