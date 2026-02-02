package com.wavesenterprise.app.api;

public interface IContract {


    class StatusItem {
        public static final String ACTIVE = "ACTIVE";
        public static final String REFUSE = "REFUSE";
        public static final String EXECUTE = "EXECUTE";
    }


    class UserRole {
        public static final String USER = "USER";
        public static final String ADMIN = "ADMIN";
        public static final String EMPLOYEE = "EMPLOYEE";
    }

    class PostalType {
        public static final String MESSAGE = "MESSAGE";
        public static final String BANDEROL = "BANDEROL";
        public static final String POSTAL = "POSTAL";
    }

    class Keys {
        public static final String USER_MAPPING = "USER_MAPPING";
        public static final String POSTAL_MAPPING = "POSTAL_MAPPING";
        public static final String TRANSFER_MAPPING = "TRANSFER_MAPPING";
        public static final String TRANSIT_MAPPING = "TRANSIT_MAPPING";
    }
}
