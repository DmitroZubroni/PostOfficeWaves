package com.wavesenterprise.app.app;

import com.wavesenterprise.app.api.IContract;
import com.wavesenterprise.app.domain.PostItem;
import com.wavesenterprise.app.domain.TransferItem;
import com.wavesenterprise.app.domain.TransitPoint;
import com.wavesenterprise.app.domain.User;
import com.wavesenterprise.sdk.contract.api.annotation.ContractAction;
import com.wavesenterprise.sdk.contract.api.annotation.ContractHandler;
import com.wavesenterprise.sdk.contract.api.annotation.ContractInit;
import com.wavesenterprise.sdk.contract.api.domain.ContractCall;
import com.wavesenterprise.sdk.contract.api.state.ContractState;
import com.wavesenterprise.sdk.contract.api.state.TypeReference;
import com.wavesenterprise.sdk.contract.api.state.mapping.Mapping;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.Objects;
import java.util.UUID;

import static com.wavesenterprise.app.api.IContract.Keys.*;
import static com.wavesenterprise.app.api.IContract.StatusItem.*;
import static com.wavesenterprise.app.api.IContract.UserRole.*;

@ContractHandler
public class Contract implements IContract {

    private ContractCall call;
    private ContractState state;

    private final Mapping<User> users;
    private final Mapping<PostItem> postals;
    private final Mapping<TransferItem> transfers;
    private final Mapping<TransitPoint> transits;

    public Contract(ContractCall call, ContractState state) {
        this.call = call;
        this.state = state;

        this.users = state.getMapping(new TypeReference<User>() {}, USER_MAPPING);
        this.postals = state.getMapping(new TypeReference<PostItem>() {}, POSTAL_MAPPING);
        this.transfers = state.getMapping(new TypeReference<TransferItem>() {}, TRANSFER_MAPPING);
        this.transits  = state.getMapping(new TypeReference<TransitPoint>() {}, TRANSIT_MAPPING);
    }

    @ContractInit
    public void init() {
        createUser("Семенов Семен Семенович", "Ростов-на-Дону", "3NpwuRU98ZwH7YHccZCuejog5hCmYe5E88N", 50, ADMIN);
        createUser("Петров Петр Петрович", " ПО г. Ростова-на-Дону", "3Ni7ji4ft3rj8BN9b8peryF9oxUkC5BFaBB", 50, EMPLOYEE);
        createUser("Антонов Антон Антонович ", "ПО г. Таганрога", "3Nsz4YW1bbr2zM29VhVgQ8yJT6ytHNuysCh", 50, ADMIN);
        createUser("Семенов Семен Семенович", "ksipt", "3NtnjmaJKiGhJokMuq24VJpzV1t7vjqgFAu", 50, USER);
    }

    // создание пользователя
    private void createUser(String name, String homeAddress, String blockchainAddress, int balance, String role) {
        User newUser = new User(name, homeAddress, blockchainAddress, balance, role);
        users.put(blockchainAddress, newUser);
    }

    //счётчик отправлений
    int dalyCounter = 0;

    // генерация трэк номера
    public String generationTracNumber(String addressFrom, String addressTo) {
        LocalDateTime now = LocalDate.now().atStartOfDay();
        DateTimeFormatter str = DateTimeFormatter.ofPattern("ddMMyyy"); // получаем актуальную дату в формате строки
        dalyCounter +=1;
        return "RR" + dalyCounter + str + addressFrom + addressTo;
    }

    // проверка на админа

    // получение пользователя
    public User getUserOrThrow(String blockchainAddress){
       return users.tryGet(blockchainAddress)
               .orElseThrow(() -> new IllegalStateException("пользователь не найден"));
    };

    // получение почтового отпарвления
    public PostItem getPostalOrThrow(String trackNumber){
        return (postals.tryGet(trackNumber)
                .orElseThrow(() -> new IllegalStateException("отправление не найдено")));
    }

    // получени денежного перевода
    public TransferItem getTransferOrThrow(String transferId){
        return transfers.tryGet(transferId)
                .orElseThrow(() -> new IllegalStateException("отправление не найдено"));
    }



    @ContractAction
    public void registration(String name, String homeAddress) {
        String user = call.getCaller(); // получаем адрес того, кто вызывает функцию
        createUser(name, homeAddress, user,0, USER);
    }

    @ContractAction
    public void setPersonInfo(String name, String homeAddress) {
        String user = call.getCaller();
        User atlant = getUserOrThrow(user);
        atlant.setName(name);
        atlant.setName(homeAddress);
        users.put(user, atlant); // записываем данные в блокчейн
    }

    @ContractAction
    public void setEmployee(String userAddress, boolean isEmployee) {
        User atlant = getUserOrThrow(userAddress);

        if(ADMIN.equals(atlant.getRole())){ // проверка неа то что ротль соответствует

            if(isEmployee) {
                atlant.setRole(EMPLOYEE);
            } else {
                atlant.setRole(USER);
            }
            users.put(userAddress, atlant);
        } else {
            throw new IllegalStateException("вы не админ");
        }


    }

    @ContractAction
    public void setPostOfficeId(String userAddress, String postOfficeId) {
        User atlant = getUserOrThrow(userAddress);
        if(ADMIN.equals(atlant.getRole())){
            atlant.setPostId(postOfficeId);
            users.put(userAddress, atlant);
        } else {
            throw new IllegalStateException("вы не админ");
        }
    }

    @ContractAction
    public void sendPostal(String recipient, String type, int clas, int weight, String addressFrom, String addressTo) {
        String user = call.getCaller();
        User atlant = getUserOrThrow(user);
        String trackNumber = generationTracNumber(addressFrom, addressTo);
        postals.put(trackNumber, new PostItem(trackNumber, user, recipient, type, clas,weight, addressFrom, addressTo));
        PostItem item = getPostalOrThrow(trackNumber);
        double amountBalance = item.getFinalPrice();
        atlant.setBalance((int) amountBalance);
        users.put(user, atlant);
    }

    @ContractAction
    public void addPostalPoint(String employeeAddress, String postOfficeId, String trackNumber, int weight) {
        String user = call.getCaller();
        User atlant = getUserOrThrow(user);
        if(EMPLOYEE.equals(atlant.getRole())){
            if(Objects.equals(atlant.getPostId(), postOfficeId)) {
                transits.put(trackNumber, new TransitPoint(employeeAddress,  postOfficeId,  weight));
            }
        }
    }

    @ContractAction
    public void getPostal(String trackNumber) {
        String user = call.getCaller();
        PostItem item = getPostalOrThrow(trackNumber);
        if(user.equals(item.getRecipient())){
            item.setStatus(EXECUTE);
            postals.put(trackNumber, item);
        }
    }

    @ContractAction
    public void refusePostal(String trackNumber) {
        String user = call.getCaller();
        PostItem item = getPostalOrThrow(trackNumber);
        if(user.equals(item.getRecipient())){
            item.setStatus(REFUSE);
            postals.put(trackNumber, item);
        }
    }

    @ContractAction
    public void sendTransfer(String recipientAddress, int amount) {
        String user = call.getCaller();
        User atlant = getUserOrThrow(user);
        int transferId = UUID.randomUUID().variant();
        transfers.put(String.valueOf(transferId), new TransferItem(user,recipientAddress, amount, transferId));
        TransferItem item = getTransferOrThrow(String.valueOf(transferId));
        int amountBalance = atlant.getBalance() - item.getAmount();
        atlant.setBalance(amountBalance);
        users.put(user, atlant);

    }

    @ContractAction
    public void getTransfer(String transferId) {
        String user = call.getCaller();
        User atlant = getUserOrThrow(user);
        TransferItem item = getTransferOrThrow(transferId);
        if(Objects.equals(item.getRecipient(), user)){
            if(Objects.equals(item.getStatus(), ACTIVE)) {
                int amount = atlant.getBalance() + item.getAmount();
                atlant.setBalance(amount);
                users.put(user,atlant);
                item.setStatus(EXECUTE);
                transfers.put(transferId, item);
            }
        }

    }

    @ContractAction
    public void refuseTransfer(String transferId) {
        String user = call.getCaller();
        TransferItem item = getTransferOrThrow(transferId);
        if(Objects.equals(item.getRecipient(), user)){
            if(Objects.equals(item.getStatus(), ACTIVE)){
                item.setStatus(REFUSE);
                transfers.put(transferId, item);
            }
        }
    }

}
