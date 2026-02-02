import React, {useContext, useState} from 'react';
import { Form, Button, Card } from 'react-bootstrap';
import {AttlantContext} from "../../../../core/context/Context.jsx";

const GetPostal = () => {

    const [trackNumber,setTrackNumber] = useState("");

    const {sender, senderPublicKey, node} = useContext(AttlantContext)

    const handleRegister = async () => {

        const body = {
            type: 104,
            version: 2,
            sender: sender,
            password: senderPublicKey,
            contractId: '9WUwrvEUUZGbP5Fda3SWbEPYUnm6qKCwu5f9v1pjyw7i',
            params: [
                { type: "string", key: "action", value: "getPostal" },
                { type: "string", key: "trackNumber", value: trackNumber }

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
                <h5> получить отправление </h5>
                <Form.Control
                    className="mb-2"
                    placeholder="трек номер"
                    onChange={e => setTrackNumber(e.target.value)}
                />


                <Button variant="primary" onClick={handleRegister}>
                    получить
                </Button>
            </Card>

        </div>

    );
}

export default GetPostal;