/**
 * Nella sintassi di seguito stiamo definendo un controller. Un controller altro non è che un oggetto
 * JS, quindi una serie di proprietà e metodi.
 * Il controller viene definito come una chiamata al metodo define di sap.ui.
 * Guardando più nel dettaglio:
 *  sap.ui.define([lista di moduli]), ([lista di istanze di componenti]) => { funzione di ritorno che ha solo l'istruzione return in cui 
 * istanziamo il nuovo controller }. 
 * Il simbolo => definisce un arrow function, che in generale è un modo di scrivere in breve una funzione
 * La funzione:
 * function multiply(a,b) {
 *  return a * b;
 * } e 
 *  (a,b) => { return (a * b) } sono equivalenti.
 *
 * Attenzione la lista di moduli e la lista di istanze di componenti devono avere lo stesso identico ordine.
 * 
 * L'implementazione definisce un oggetto di tipo Controller in estensione della 
 * classe controller base. 
 * Controller.extend("bookstore.controller.View1") è equivalente a dire class View1 extends Controller.
 * 
 * Tutto ciò viene fatto per rispettare il pattern Asynchronous Module Loading.
 * L'ordine degli eventi a runtime è:
 * 1. UI5 trova il controller
 * 1. Il framework UI5 carica i moduli necessari alla sua definizione
 * 3. Li assoccia nello scope del controller ai nomi definiti nella lista parametri
 * 4. Istanzia il controller definito e lo associa al path definito nella funzione extend
 * 5. Associa il modulo così creato alla view.
 * 
 * Il vantaggio di questo è che le chiamate necessarie a recuperare i file al punto 2 avengono
 * asincronamente e in parallelo, una volta che sapUi5 è stato istanziato. Di conseguenza:
 * 1. Vengono caricati solo i moduli necessari al funzionamento della view che sto usando
 * 2. Le pagine non sono bloccate dal caricamento di altre componenti.
 * 3. Ho un sistema di gestione delle dipendenze
 */ 

sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "bookstore/model/models",
], (Controller, JSONModel, Models) => {
    "use strict"; /**questo dice che questo controller lavora in modalità strict
                   * Va necessariamente come prima istruzione.
                   */
    return Controller.extend("bookstore.controller.View1", {
        /**Ogni controllare offre quattro metodi di Lifecycle. Questi quattro metodi
         * vengono lanciati ogni qual volta un controller nasce, cresce e muore.
         * Questi metodi scattano su eventi chiamati lifecycle hooks e vengono richiamati
         * automaticamente dai componenti. Nei nostri controller possiamo dichiarare degli 
         * ovveride e modificarne il comportamento.
         * Sono: 
         *  1. onInit->viene lanciato automaticamente quando il controller viene istanziato
         *  2. onBeforeRendering-> viene lanciato prima che il componente venga renderizzato
         *  3. onAfterRendering-> viene chiamato dopo che il compononente è stato renderizzato
         *  4. onExit-> viene chiamato quando il componente viene distrutto     
         */
        onInit() {
            /**
             * Il metodo onInit viene lanciato una sola volta quando il componente viene istanziato:
             * Un utilizzo classico del metodo onInit è quello di bindare la view a dei modelli locali.
             * Qui ad esempio dichiaro un modello chiamato oModel, composto da un JSON con delle proprietà booleane
             */
            var oModel = new JSONModel({
                            isBooksVisible: true,
                            isInventoryVisible: true,
                            branch : ""
                        }); 
            
            /**Creo un modello locale compatibile con gli Item di una ComboBox */
            var oBranchesModel = Models.createBranchesModel();
 
                isBooksVisible: true,
                isInventoryVisible: true,
                branch : "Branch A",
                //Modello per combobox di tab transaction per differenziare il supplierid
                isSupplierIDVisible: false,
                isClientIDVisible: false,
                //Modello per combobox per colonna 
                isPurchase: false,
                isSale: false,
                TransactionType: "sale"

            }); 

            /**
             * E poi lo collego alla view tramite il metodo setModel assegnandogli il nome
             * "masterView" -> questo fa si che le proprietà del modello sono accessibili dalla view
             * sfruttando la sintassi "<proprietà_componente>" = "{masterView>/<nome_proprietà>}". 
             * Quindi usare modelli locali per settare proprietà delle View.
             * Il vantaggio è che il comportamento diventa più "dichiarativo" rispetto a quello
             * imperativo del modificare il comportamento chiamando i metodi offerti dai singoli
             * componenti.
             */
            this.getView().setModel(oModel, "masterView");
            
        },
        
       onSelectClientID: function () {
    const oSmartTable = this.byId("TransactionIDSmartTable");
    oSmartTable.rebindTable();
},
onSelectSupplierID: function () {
    const oSmartTable = this.byId("TransactionIDSmartTable");
    oSmartTable.rebindTable();
},
 onSelectSale: function () {
    const oSmartTable = this.byId("TransactionIDSmartTable");
    oSmartTable.rebindTable();
},
        
        formatterCampo: function (oRow) {
    const oModel = this.getView().getModel("masterView");

    const bClient = oModel.getProperty("/isClientIDVisible");
    const bSupplier = oModel.getProperty("/isSupplierIDVisible");

    // Priorità chiara
    if (bSupplier && !bClient) {
        return oRow.SupplierID;
    }

    if (bClient && !bSupplier) {
        return oRow.ClientID;
    }

    // Se entrambi o nessuno → vuoto (oppure testo custom)
    return "";
},


     onChangeTransactionType: function (oEvent) {
         var sKey = oEvent.getParameter("selectedItem").getKey();
         var oModel = this.getView().getModel("masterView");
         // Aggiorna il modello
         oModel.setProperty("/TransactionType", sKey);
         // Gestione visibilità colonne
         oModel.setProperty("/isClientIDVisible", sKey === "sale");
         oModel.setProperty("/isSupplierIDVisible", sKey === "purchase");
         // Ribinda la tabella
         const oSmartTable = this.byId("TransactionIDSmartTable");
         oSmartTable.rebindTable();
        },



        onBeforeRendering() {
            /**
             * Il metodo onBeforeRendering viene chiamato ogni qual volta il componente sta per essere
             * renderizzato. L'utilizzo standard di questo lifeCycle hook è compiere attività di clean up.
             */

            /**
             * Ad esempio richiamando il metodo di utilità per resettare la configurazione della view
             */
            this.resetViewConfiguration();
        },

        onAfterRendering() {
            /**
             * Il metodo onAfterRendeing viene chiamato ogni qual volta il componente è stato renderizzato.
             * L'utilizzo standard di questo lifeCycle hook è modificare il componente dopo che quest'ultimo
             * è stato completamente renderizzato.
             * 
             * Ma perché dovrei modificare il componente dopo il renderizzamento? Perché qui sono sicuro che tutti
             * i suoi sotto componenti esistono, che sono cioè accessibili dalla view.
             */

        },

        onExit(){
            /**
             * Il metodo onExit viene chiamato quando il componente viene distrutto. Questo avviene 
             * ogni qual volta il componente "esce" definitivamente dalla pagina web, cioè:
             *  1.si naviga ad un altra pagina, quindi il componente non è più presente nella pagina HTML attuale
             *  2.si ricarica una pagina
             */
        },

        onBeforeRebindInventory(oEvent){
            /**
             * Il metodo viene richiamato ogni qual volta la tabella Inventory viene ribindata, cioè quando parte
             * una chiamata GET per i dati dell'entità.
             */
            
            /**
             * Il binding è definito nel parametro "bindingParams" dell'evento. Su questo eseguo 
             * delle manipolazioni
             */
            var mBindingParams = oEvent.getParameter("bindingParams");

            var oModel = this.getView().getModel("masterView");

            
            /**
             * Aggiungo il parametro "expand", questo parametro contiene una lista di NavigationProperties,
             * come definito nel metadata, che consentono di recuperare eventuali altre entità associate
             */
            mBindingParams.parameters.expand = "Book"; 

            /**
             * Aggiungo un ordinamento basato sul campo Location
             */
            var oSorter = new sap.ui.model.Sorter("Location", false); 
            if (!mBindingParams.sorter) {
                mBindingParams.sorter = [];
            }
            
            if(oModel.getProperty("/branch") !== ""){
                mBindingParams.filters.push(
                new sap.ui.model.Filter("Location", "EQ",oModel.getProperty("/branch")));
            }
            mBindingParams.sorter.push(oSorter);
        },

        onBeforeRebindTransaction(oEvent){
            var oModel = this.getView().getModel("masterView");
            var mBindingParams = oEvent.getParameter("bindingParams");
            mBindingParams.filters.push(
                new sap.ui.model.Filter("TransactionType", "EQ",oModel.getProperty("/TransactionType"))
            )
        },
        




        onPressResetViewConfiguration(oEvent){
            /** Richiama semplcimente il metodo di utility*/
            this.resetViewConfiguration();
        },

        resetViewConfiguration(){
            /**Recupero il modello masterView e setto la proprietà allo stato di
             * partenza.
             */
            var oMasterView = this.getView().getModel("masterView");
            
            oMasterView.setProperty("/isBooksVisible", true);
            oMasterView.setProperty("/isInventoryVisible", true);
            oMasterView.setProperty("/branch", "");
        },

        onBranchSelection(oEvent){
            var oMasterView = this.getView().getModel("masterView");
            /**
             * L'evento di selezione ha come parametro "selectedItem", che ritorna l'oggetto
             * selezionato. Come abbiamo visto sopra l'oggetto selezionato è composto da "key" 
             * e "text". Recupero poi la chiave con il metodo getParameter.
             * 
             */
            var selectedKey =  oEvent.getParameter("selectedItem").getProperty("key");

            /**
             * Setto il branch selezionato tramite la proprietà branch del modello
             */
            oMasterView.setProperty("/branch", selectedKey);

            /**
             * Recupero l'oggetto tabella tramite il suo id. Il metodo getView() e il 
             * successivo byId() sono metodi core derivati dalla superclasse
             * sap.ui.core.mvc.Controller. Per funzionare il metodo byId richiede la
             * presenza della proprietà id nel componente.
             */
            var oInventoryTable = this.getView().byId("inventorySmartTable");
            
            /**
             * Infine richiamo il metodo rebindTable della tabella. Questo metodo
             * forza il rebind della tabella, quindi rilancia di conseguenza l'evento
             * beforeTableRebind, in cui come abbiamo visto filtriamo tramite la proprietà
             * branch del masterView. 
             */
            oInventoryTable.rebindTable();
        },

        onBookDetail(oEvent){

            /**
             * Recupero il modello dati princiali dell'applicazione
             */
            var oDataModel = this.getView().getModel();
            
            /**
             * Recupero il singolo oggetto, cioè l'oggetto del binding specifico 
             * di questa riga
             */
            var obj = oEvent.getSource().getBindingContext().getObject();
            /**
             * Il path viene creato tramite il metodo createKey, qui gli viene
             * passata l'entità a cui voglio navigare "/Books" e un JSON contenente
             * la sua chiave, che in questo caso è composto dal solo BookID.
             * In questo modo creo il target della navigazione.
             */
            var path = oDataModel.createKey("/Books", {
                BookID: obj.BookID,
            });
            /**
             * Recupero il router, cioè l'oggetto che si occupa di settare la
             * navigazione tra pagine.Il router viene inizializzato al lancio
             * tramite il file component.js
             */
            var oRouter = this.getOwnerComponent().getRouter();
            /**
             * Tramite il metodo navTo del router navigo ad uno dei Target
             * definiti nel manifest, nel caso BookDetail. Anche qui devo 
             * specificare i parametri definiti. Nel manifest ho definito 
             * il path di navigazione come Book{BookID}, si aspetta quindi un solo
             * parametro BookID. Qui non sto passando il valore di BookID, ma il
             * path di BookID, cioè la parte successiva dell'url creato 
             * sopra.
             */
            oRouter.navTo("BookDetail", {
                BookID: path.substring("/Books".length)
            });
        }

    });
});
