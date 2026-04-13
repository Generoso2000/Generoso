sap.ui.define([
  "sap/ui/core/util/MockServer"
], function (MockServer) {
  "use strict";

  return {
    init: function () {
        var sPath = sap.ui.require.toUrl("bookstore/localService");
      var oMockServer = new MockServer({
        rootUri: "/odata/v2/bookstore/"
      });

      oMockServer.simulate(sPath +"/metadata.xml", {
        sMockdataBaseUrl: sPath + "/data",
        bGenerateMissingMockData: false
      });

      oMockServer.start();
    }
  };
});