import { useContext } from "react";
import { AttlantContext } from "../../../core/context/Context.jsx";
import { Button, Form, FormControl, FormGroup, FormLabel } from "react-bootstrap";

const Autorization = () => {

    const { sender, senderPublicKey, node, setSender, setSenderPublicKey, setNode, setIsAuthorized } = useContext(AttlantContext);

    const handleLogin = (e) => {
        e.preventDefault();
        if (sender && senderPublicKey && node) {
            setIsAuthorized(true);
            alert("Данные сохранены в контексте!");
            console.log("Текущий стейт:", { sender, senderPublicKey, node });
        } else {
            alert("Пожалуйста, заполните все поля");
        }
    };

    return (
        <Form className="container" onSubmit={handleLogin}>
            <h2> Авторизация </h2>

            <FormGroup className="mb-3">
                <FormLabel>Ваш адрес</FormLabel>
                <FormControl
                    value={sender} // Привязываем значение к контексту
                    placeholder="3P1WZF1GhxxWbG264cArs6vnxC2bkWXUCe3..."
                    onChange={e => setSender(e.target.value)}
                />
            </FormGroup>

            <FormGroup className="mb-3">
                <FormLabel>Пароль</FormLabel>
                <FormControl
                    value={senderPublicKey}
                    placeholder="zTsCPLHUb0hhh5pjnGxtVQ"
                    onChange={e => setSenderPublicKey(e.target.value)}
                />
            </FormGroup>

            <FormGroup className="mb-3">
                <FormLabel>запрос с  соответствующим портом ноды</FormLabel>
                <FormControl
                    value={node}
                    placeholder="http://localhost:6862/transactions/signAndBroadcast"
                    onChange={e => setNode(e.target.value)}
                />
            </FormGroup>

            <Button className='w-100' type="submit">
                Авторизоваться
            </Button>
        </Form>
    );
};

export default Autorization;