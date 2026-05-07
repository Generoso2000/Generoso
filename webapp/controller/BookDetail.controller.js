

sap.ui.define([
    "bookstore/controller/BaseController",
    "sap/ui/model/json/JSONModel",
    "bookstore/model/models",
    "sap/m/MessageBox"
], (BaseController, JSONModel, Models, MessageBox) => {
    "use strict";
    return BaseController.extend("bookstore.controller.BookDetail", {

        onInit() {
            /**
             * Nell'onInit del controller relativo al libro assegno un handler all'evento
             * patternMatched. Quest'evento scatta ogni qual volta che la route specifica
             * viene selezionata per navigazione al termine della navigazione stessa.
             */
            var oRouter = this.getOwnerComponent().getRouter();
            /**
             * Questa istruzione impone guarda ogni qual volta navighi a questa pagina
             * devi eseguire il metodo _onObjectMatched. 
             * 
             * E' in questo metodo che verranno eseguiti i binding all'entità Book specifica
             * che vogliamo visualizzare. 
             * 
             * Perché non eseguire il binding nell'onInit?
             * L'onInit viene eseguito una sola volta quando il controller entra in memoria. 
             * Quindi in realtà alla seconda navigazione non verrebbe eseguito
             * 
             * Perché non farlo nell'onAfterRendering?
             * Perché ogni qual volta abbiamo un qualsiasi tipo d'errore rischiamo di far 
             * vedere dati sporchi.
             */
            oRouter.getRoute("BookDetail").attachPatternMatched(this._onObjectMatched, this);
        },

        _onObjectMatched(oEvent) {

            var that = this;
            var sObjectId = oEvent.getParameter("arguments").BookID;

 
            this.getView().getModel().read("/Books" + sObjectId,                
                {   
                    success: function (oObject) {
                        that._bindView("/Books" + sObjectId);

                    }, error: function (error) {
                       MessageBox.error(that.getResourceBundle().getText("pageNotFound"))
                    }
                })
        },


        _bindView(sObjectPath) {
            this._unbindView();

            this.getView().bindElement({
                path: sObjectPath,
                events: {
                    dataRequested: function () {
                      
                    },
                    dataReceived: function (oEvent) {
                 
                    }
                }
            });
        },

        _unbindView: function () {
            this.getView().bindElement("/NONE");
        },

        onNavBack: function () {
            /**
             * Quando navigo indietro eseguo operazioni di pulizia
             */
            //unbinding della view
            this._unbindView()
            
            //ritorno alla view1
            this.getRouter().navTo("RouteView1");
            
        }

    });
});