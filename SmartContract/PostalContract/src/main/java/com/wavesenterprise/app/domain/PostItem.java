package com.wavesenterprise.app.domain;

import java.util.List;

import static com.wavesenterprise.app.api.IContract.StatusItem.ACTIVE;

public class PostItem {

    private  String trackNumber; // трек номер
    private  String sender; // отправитедб
    private  String recipient; // получатель
    private  String type; // тип сообщение бандероль посылка
    private  int clas; // класс отправления 1 2 3
    private  int timeDeparture; // время за которое посылка дойдёт до получателя
    private  double priceDeparture; // цена отправления
    private  int weight; // вес
    private  int importantValue; // объявленная стоимость
    private  double finalPrice; // итоговая цена
    private  String addressFrom; // адрес отправления
    private  String addressTo; // адресс назначения
    private List<TransitPoint> transitHistory; // история движения посылки
    private String status;

    public PostItem( String trackNumber,  String sender, String recipient, String type, int clas,  int weight, String addressFrom, String addressTo) {
        this.trackNumber =  trackNumber;
        this.sender = sender;
        this.recipient =recipient;
        this.type = type;
        this.clas =  clas;
        this.timeDeparture = calcTime(clas);
        this.priceDeparture = calcTime( clas, weight);
        this.weight = weight;
        this.importantValue =  0;
        this.finalPrice = priceDeparture * weight + importantValue * 0.1;
        this.addressFrom =addressFrom;
        this.addressTo = addressTo;
        this.status = ACTIVE;
    }

    public PostItem() {};

    public int calcTime(int clas) {
        if(clas == 1) return 5;
        if(clas == 2) return 10;
        return 15;
    }

    public double calcTime(int clas, int weight) {
        if(clas == 1) return 0.5;
        if(clas == 2) return 0.3;
        return 0.1;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public void addTransitPoint(String employeeAddress, String postOfficeId) {
        transitHistory.add(
                new TransitPoint(employeeAddress, postOfficeId, this.weight)
        );
    }

    public List<TransitPoint> getTransitHistory() {
        return transitHistory;
    }

    public void setTransitHistory(List<TransitPoint> transitHistory) {
        this.transitHistory = transitHistory;
    }

    public String getTrackNumber() {
        return trackNumber;
    }

    public void setTrackNumber(String trackNumber) {
        this.trackNumber = trackNumber;
    }

    public String getSender() {
        return sender;
    }

    public void setSender(String sender) {
        this.sender = sender;
    }

    public String getRecipient() {
        return recipient;
    }

    public void setRecipient(String recipient) {
        this.recipient = recipient;
    }

    public String getType() {
        return type;
    }

    public void setType(String type) {
        this.type = type;
    }

    public int getClas() {
        return clas;
    }

    public void setClas(int clas) {
        this.clas = clas;
    }

    public int getTimeDeparture() {
        return timeDeparture;
    }

    public void setTimeDeparture(int timeDeparture) {
        this.timeDeparture = timeDeparture;
    }

    public double getPriceDeparture() {
        return priceDeparture;
    }

    public void setPriceDeparture(double priceDeparture) {
        this.priceDeparture = priceDeparture;
    }

    public int getWeight() {
        return weight;
    }

    public void setWeight(int weight) {
        this.weight = weight;
    }

    public int getImportantValue() {
        return importantValue;
    }

    public void setImportantValue(int importantValue) {
        this.importantValue = importantValue;
    }

    public double getFinalPrice() {
        return finalPrice;
    }

    public void setFinalPrice(double finalPrice) {
        this.finalPrice = finalPrice;
    }

    public String getAddressFrom() {
        return addressFrom;
    }

    public void setAddressFrom(String addressFrom) {
        this.addressFrom = addressFrom;
    }

    public String getAddressTo() {
        return addressTo;
    }

    public void setAddressTo(String addressTo) {
        this.addressTo = addressTo;
    }
}
