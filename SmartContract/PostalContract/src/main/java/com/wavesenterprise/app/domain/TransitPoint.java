package com.wavesenterprise.app.domain;

public class TransitPoint {

    private String employeeAddress; // адрес сотрудника
    private String postOfficeId; // айди полчтового отделения
    private long timestamp; // время приёмки отправления
    private int weight; // вес

    public TransitPoint(String employeeAddress, String postOfficeId, int weight) {
        this.employeeAddress = employeeAddress;
        this.postOfficeId = postOfficeId;
        this.timestamp = System.currentTimeMillis();
        this.weight = weight;
    }

    public TransitPoint() {};

    public int getWeight() {
        return weight;
    }

    public void setWeight(int weight) {
        this.weight = weight;
    }

    public String getEmployeeAddress() {
        return employeeAddress;
    }

    public void setEmployeeAddress(String employeeAddress) {
        this.employeeAddress = employeeAddress;
    }

    public String getPostOfficeId() {
        return postOfficeId;
    }

    public void setPostOfficeId(String postOfficeId) {
        this.postOfficeId = postOfficeId;
    }

    public long getTimestamp() {
        return timestamp;
    }

    public void setTimestamp(long timestamp) {
        this.timestamp = timestamp;
    }
}
