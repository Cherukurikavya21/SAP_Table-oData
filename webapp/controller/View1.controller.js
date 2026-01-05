sap.ui.define([
  "sap/ui/core/mvc/Controller"
], function (Controller) {
  "use strict";

  return Controller.extend("naruto.table.controller.View1", {

    onCategoryChange: function (oEvent) {
      var oItem = oEvent.getParameter("selectedItem");
      if (!oItem) {
        return;
      }

      var sPath = oItem.getBindingContext().getPath();

      var oTable = this.byId("idT_Products");
      oTable.bindElement({
        path: sPath
      });
    }

  });
});
