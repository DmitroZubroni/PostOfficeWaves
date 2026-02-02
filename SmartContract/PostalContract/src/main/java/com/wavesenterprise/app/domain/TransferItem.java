package com.wavesenterprise.app.domain;

import static com.wavesenterprise.app.api.IContract.StatusItem.ACTIVE;

public class TransferItem {

    private String sender; // отправитель
    private String recipient; // получатель
    private int amount; //сумма
    private long timeLife; // время жизни
    private int transferId; // айди перевода
    private String status; // статус перевода

    public TransferItem( String sender, String recipient, int amount, int transferId) {
        this.sender =  sender;
        this.recipient = recipient;
        this.amount =amount;
        this.timeLife = System.currentTimeMillis() + 5000L;
        this.transferId = transferId;
        this.status = ACTIVE;
    }

    public TransferItem() {}

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public int getTransferId() {
        return transferId;
    }

    public void setTransferId(int transferId) {
        this.transferId = transferId;
    }

    public String getRecipient() {
        return recipient;
    }

    public void setRecipient(String recipient) {
        this.recipient = recipient;
    }

    public String getSender() {
        return sender;
    }

    public void setSender(String sender) {
        this.sender = sender;
    }

    public String getRecepient() {
        return recipient;
    }

    public void setRecepient(String recepient) {
        this.recipient = recepient;
    }

    public int getAmount() {
        return amount;
    }

    public void setAmount(int amount) {
        this.amount = amount;
    }

    public long getTimeLife() {
        return timeLife;
    }

    public void setTimeLife(long timeLife) {
        this.timeLife = timeLife;
    }
}
