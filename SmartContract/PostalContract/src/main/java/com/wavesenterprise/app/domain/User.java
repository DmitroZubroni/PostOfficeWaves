package com.wavesenterprise.app.domain;

public class User {

    private String name; // имя
    private String homeAddress; // домашний адресс
    private String blockchainAddress; // блокчейн адрес
    private int balance; // баланс
    private String role; // роль
    private String postId; // id почтового отделения в котором работает пользователь


    public User( String name, String homeAddress, String blockchainAddress, int balance, String role) {
        this.name = name;
        this.homeAddress = homeAddress;
        this.blockchainAddress = blockchainAddress;
        this.balance = balance;
        this.role = role;
        this.postId = null;
    }

    public User() {}; // дляч сериализации данных


    public String getPostId() {
        return postId;
    }

    public void setPostId(String postId) {
        this.postId = postId;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getHomeAddress() {
        return homeAddress;
    }

    public void setHomeAddress(String homeAddress) {
        this.homeAddress = homeAddress;
    }

    public String getBlockchainAddress() {
        return blockchainAddress;
    }

    public void setBlockchainAddress(String blockchainAddress) {
        this.blockchainAddress = blockchainAddress;
    }

    public int getBalance() {
        return balance;
    }

    public void setBalance(int balance) {
        this.balance = balance;
    }

    public String getRole() {
        return role;
    }

    public void setRole(String role) {
        this.role = role;
    }
}
