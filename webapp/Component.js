sap.ui.define([
    "sap/ui/core/UIComponent",
    "bookstore/model/models",
    "sap/ui/core/util/MockServer"
], (UIComponent, models, MockServer) => {
    "use strict";

    return UIComponent.extend("bookstore.Component", {
        metadata: {
            manifest: "json",
            interfaces: [
                "sap.ui.core.IAsyncContentCreation"
            ]
        },

        init() {
            // call the base component's init function
            UIComponent.prototype.init.apply(this, arguments);

            // set the device model
            this.setModel(models.createDeviceModel(), "device");

            // enable routing
            this.getRouter().initialize();

            //set mock server
              const oMockServer = new MockServer({
                rootUri: "/odata/v2/bookstore/"
                });

                oMockServer.simulate("localService/metadata.xml", {
                    sMockdataBaseUrl: "localService/mockdata",
                    bGenerateMissingMockData: true
                });

                oMockServer.start();
        }
    });
});