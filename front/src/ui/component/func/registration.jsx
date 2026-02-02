import React, {useContext, useState} from 'react';
import { Form, Button, Card } from 'react-bootstrap';
import Header from "../Header.jsx";
import {AttlantContext} from "../../../core/context/Context.jsx";

const Registration = () => {
    const [name, setName] = useState('');
    const [homeAddress, setHomeAddress] = useState('');

    const {sender, senderPublicKey, node} = useContext(AttlantContext)


    const handleRegister = async () => {

        const body = {
            type: 104,
            version: 2,
            sender: sender,
            password: senderPublicKey,
            contractId: '9WUwrvEUUZGbP5Fda3SWbEPYUnm6qKCwu5f9v1pjyw7i',
            params: [
                { type: "string", key: "action", value: "registration" },
                { type: "string", key: "name", value: name },
                { type: "string", key: "homeAddress", value: homeAddress }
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
                <h5> зарегестрироваться в системе </h5>
                <Form.Control
                    className="mb-2"
                    placeholder="Имя"
                    onChange={e => setName(e.target.value)}
                />
                <Form.Control
                    className="mb-2"
                    placeholder="Домашний адрес"
                    onChange={e => setHomeAddress(e.target.value)}
                />
                <Button variant="primary" onClick={handleRegister}>
                    зарегестрироваться
                </Button>
            </Card>

        </div>

    );
}

export default Registration;