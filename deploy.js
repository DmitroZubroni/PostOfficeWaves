await fetch("http://localhost:6882/transactions/signAndBroadcast", {
    method: "POST",
    headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
    },
    body: JSON.stringify({
        "type": 103,
        "version": 2,
        "sender": "3P1WZF1GhxxWbG264cArs6vnxC2bkWXUCe3",
        "password": "zTsCPLHUb0hhh5pjnGxtVQ",
        "image": "registry.hub.docker.com/apolanir/module2:1.0.0",
        "contractName": "Contract",
        "imageHash": "57aebc81cf3c9fb7fbd258725bd3120339f56cc80cc7302c28f6c4460c32e50b",
        "params": [
    {
        "type": "string",
        "key": "action",
        "value": "init"
        }
    ],
    "fee": 100000000,
    "timestamp": Date.now(),
    "feeAssetId": null
    })
})