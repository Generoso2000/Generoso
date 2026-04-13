sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/base/i18n/Localization"
], (BaseController, Localization) => {
  "use strict";

  return BaseController.extend("bookstore.controller.App", {
      onInit() {
        console.log("UI5 language:", Localization.getLanguageTag().toString());
      }
  });
});