

sap.ui.define([
    "bookstore/controller/BaseController",
    "sap/ui/model/json/JSONModel",
    "bookstore/model/models",
    "sap/m/MessageBox"
], (BaseController, JSONModel, Models, MessageBox) => {
    "use strict";
    return BaseController.extend("bookstore.controller.ClientDetail", {

        onInit() {
  
            var oRouter = this.getOwnerComponent().getRouter();

            oRouter.getRoute("ClientDetail").attachPatternMatched(this._onObjectMatched, this);
        },

        _onObjectMatched(oEvent) {
     
            
            var that = this;//con questa istruzione inserisco nella variabile
                            //that questo controller.
            var sObjectId = oEvent.getParameter("arguments").ClientID;

            /**
             * Qui chiamo il metodo read del mio modello dati. 
             * il metodo prende due argomenti il path che voglio leggere
             * e un oggetto complesso, composto da due proprietà success e
             * error. success e error altro non sono che due funzioni, che a loro
             * volta vengono registrate in questa chiamata read specifica come handler
             * dell'errore o della corretta esecuzione. Se la chiamata di lettura
             * va bene allora l'esecuzione continuerà con il success, altrimenti 
             * entrerà nel ramo error.
             */
            this.getView().getModel().read("/Clients" + sObjectId,                
                {   
                
                    urlParameters:{
                        "$expand": "Transactions"
                    },
                    success: function (oObject) {
                       
                        that._bindView("/Clients" + sObjectId);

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
     
            this._unbindView();
            
            //ritorno alla view1
            this.getRouter().navTo("RouteView1");
            
        }

    });
});