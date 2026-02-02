import React, {useContext, useState} from 'react';
import { Form, Button, Card } from 'react-bootstrap';
import {AttlantContext} from "../../../../core/context/Context.jsx";

const GetPostal = () => {

    const [transferId, setTransferId] = useState('');

    const {sender, senderPublicKey, node} = useContext(AttlantContext)

    const handleRegister = async () => {

        const body = {
            type: 104,
            version: 2,
            sender: sender,
            password: senderPublicKey,
            contractId: '9WUwrvEUUZGbP5Fda3SWbEPYUnm6qKCwu5f9v1pjyw7i',
            params: [
                { type: "string", key: "action", value: "refuseTransfer" },
                { type: "string", key: "trackNumber", value: transferId }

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
                <h5> отказаться от денежного перевода </h5>
                <Form.Control
                    className="mb-2"
                    placeholder="айди перевода"
                    onChange={e => setTransferId(e.target.value)}
                />


                <Button variant="primary" onClick={handleRegister}>
                    отказаться
                </Button>
            </Card>

        </div>

    );
}

export default GetPostal;