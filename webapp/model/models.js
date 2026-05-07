sap.ui.define([
    "sap/ui/model/json/JSONModel",
    "sap/ui/Device"
], 
function (JSONModel, Device) {
    "use strict";

    return {
        /**
         * Provides runtime information for the device the UI5 app is running on as a JSONModel.
         * @returns {sap.ui.model.json.JSONModel} The device model.
         */
        createDeviceModel: function () {
            var oModel = new JSONModel(Device);
            oModel.setDefaultBindingMode("OneWay");
            return oModel;
        },

        createBranchesModel: function() {
            var oModel = new JSONModel({
                list: [
                    {
                        key: "",
                        text: ""
                    },
                    {
                        key: "Branch A",
                        text: "Branch A"
                    },  {
                        key: "Branch B",
                        text: "Branch B"
                    },
                    {
                        key: "Main Store",
                        text: "Main Store"
                    },
                    {
                        key: "Warehouse",
                        text: "Warehouse"
                    }
                ]}
            );
            oModel.setDefaultBindingMode("OneWay");
            return oModel;
        },

        createMasterViewModel: function(){
            var oModel = new JSONModel({
                isBooksVisible: true,
                isInventoryVisible: true,
                branch : ""
            }); 
            oModel.setDefaultBindingMode("OneWay");
            return oModel;
        }

    };

});