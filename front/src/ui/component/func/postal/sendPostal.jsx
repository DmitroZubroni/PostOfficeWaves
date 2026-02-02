import React, {useContext, useState} from 'react';
import { Form, Button, Card } from 'react-bootstrap';
import {AttlantContext} from "../../../../core/context/Context.jsx";

const SetPostOfficeId = () => {
    const [recipient, setRecipient] = useState('');
    const [type, setType] = useState('');
    const [clas, setClas] = useState('');
    const [weight, setWeight] = useState('');
    const [addressFrom, setAddressFrom] = useState('');
    const [addressTo, setAddressTo] = useState('');

    const {sender, senderPublicKey, node} = useContext(AttlantContext)

    const handleRegister = async () => {

        const body = {
            type: 104,
            version: 2,
            sender: sender,
            password: senderPublicKey,
            contractId: '9WUwrvEUUZGbP5Fda3SWbEPYUnm6qKCwu5f9v1pjyw7i',
            params: [
                { type: "string", key: "action", value: "sendPostal" },
                { type: "string", key: "recipient", value: recipient },
                { type: "string", key: "type", value: type },
                { type: "string", key: "clas", value: clas },
                { type: "string", key: "weight", value: weight },
                { type: "string", key: "addressFrom", value: addressFrom },
                { type: "string", key: "type", addressTo: addressTo }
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
                <h5> отправление посылки </h5>
                <Form.Control
                    className="mb-2"
                    placeholder="кому вы отправляете"
                    onChange={e => setRecipient(e.target.value)}
                />
                <Form.Control
                    className="mb-2"
                    placeholder="тип посылки"
                    onChange={e => setType(e.target.value)}
                />

                <Form.Control
                    className="mb-2"
                    placeholder="класс"
                    onChange={e => setClas(e.target.value)}
                />

                <Form.Control
                    className="mb-2"
                    placeholder="вес"
                    onChange={e => setWeight(e.target.value)}
                />
                <Form.Control
                    className="mb-2"
                    placeholder="откуда отправляете"
                    onChange={e => setAddressFrom(e.target.value)}
                />

                <Form.Control
                    className="mb-2"
                    placeholder="куда отправляете"
                    onChange={e => setAddressTo(e.target.value)}
                />

                <Button variant="primary" onClick={handleRegister}>
                    отпрвить
                </Button>
            </Card>

        </div>

    );
}

export default SetPostOfficeId;