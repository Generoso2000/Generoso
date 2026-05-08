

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
            /**
             * Sull'object matched mi recupero il parametro BookID, cioè
             * il path a cui sto navigando
             */
            var that = this;//con questa istruzione inserisco nella variabile
                            //that questo controller.
            var sObjectId = oEvent.getParameter("arguments").BookID;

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
            this.getView().getModel().read("/Books" + sObjectId,                
                {   
                    /**
                     * Posso manipolare la chiamata tramite il parametro
                     * urlParameters, qui gli sto dicendo di espandare l'estrazione
                     * all'entità "Authors" tramite il parametro $expand
                     */
                    urlParameters:{
                        "$expand": "Authors"
                    },
                    success: function (oObject) {
                        /**
                         * All'interno di queste funzioni non avete disponibile il this!
                         * il this rappresenta il contesto di esecuzione, che però non 
                         * è questo controller, ma è il contesto di esecuzione dell'handler
                         * della chiamata OData. Questa funzione vede però ancora le variabili
                         * definite all'interno di questo metodo, ergo possiamo accedere ai metodi
                         * del controller tramite la variabile that impostata sopra.
                         * Se trovo i dati chiamo il metodo _bindView.
                         */
                        that._bindView("/Books" + sObjectId);

                    }, error: function (error) {
                       MessageBox.error(that.getResourceBundle().getText("pageNotFound"))
                    }
                })
        },


        _bindView(sObjectPath) {
            /**
             * Prima ripulisco il binding 
             */
            this._unbindView();

            /**
             * Dopodiche recuperò la view e associo il path
             * della risorsa tramite il metodo bindElement. La mia 
             * view di dettaglio e ora collegata al libro specifico.
             */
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
            /**
             * L'unbindView forza la pulizia del binding associando la view
             * alla risorsa inesistente /NONE
             */
            this.getView().bindElement("/NONE");
        },

        onNavBack: function () {
            /**
             * Quando navigo indietro eseguo operazioni di pulizia
             */
            //unbinding della view
            this._unbindView();
            
            //ritorno alla view1
            this.getRouter().navTo("RouteView1");
            
        }

    });
});