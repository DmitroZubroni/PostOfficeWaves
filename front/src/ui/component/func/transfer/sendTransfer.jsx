import React, {useContext, useState} from 'react';
import { Form, Button, Card } from 'react-bootstrap';
import {AttlantContext} from "../../../../core/context/Context.jsx";

const SendTransfer = () => {
    const [recipient, setRecipient] = useState('');
    const [amount, setAmount] = useState('');

    const {sender, senderPublicKey, node} = useContext(AttlantContext)

    const handleRegister = async () => {

        const body = {
            type: 104,
            version: 2,
            sender: sender,
            password: senderPublicKey,
            contractId: '9WUwrvEUUZGbP5Fda3SWbEPYUnm6qKCwu5f9v1pjyw7i',
            params: [
                { type: "string", key: "action", value: "sendTransfer" },
                { type: "string", key: "recipient", value: recipient },
                { type: "string", key: "amount", value: amount },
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
                <h5> отправление денежного перевода </h5>
                <Form.Control
                    className="mb-2"
                    placeholder="кому вы отправляете"
                    onChange={e => setRecipient(e.target.value)}
                />
                <Form.Control
                    className="mb-2"
                    placeholder="сколько"
                    onChange={e => setAmount(e.target.value)}
                />

                <Button variant="primary" onClick={handleRegister}>
                    отпрвить
                </Button>
            </Card>

        </div>

    );
}

export default SendTransfer;