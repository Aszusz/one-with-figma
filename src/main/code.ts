// This plugin displays the current Figma selection and shows the IDs of selected elements.

// This file holds the main code for plugins. Code in this file has access to
// the *figma document* via the figma global object.
// You can access browser APIs in the <script> tag inside "ui.html" which has a
// full browser environment (See https://www.figma.com/plugin-docs/how-plugins-run).

// This shows the HTML page in "ui.html".
figma.showUI(__html__, { width: 300, height: 400 });

// Calls to "parent.postMessage" from within the HTML page will trigger this
// callback. The callback will be passed the "pluginMessage" property of the
// posted message.
figma.ui.onmessage = (msg: { type: string }) => {
  // One way of distinguishing between different types of messages sent from
  // your HTML page is to use an object with a "type" property like this.
  if (msg.type === 'get-selection') {
    // Get the current selection
    const selection = figma.currentPage.selection;

    // Extract the IDs from the selected nodes
    const selectedIds = selection.map((node) => node.id);

    // Send the selection data back to the UI
    figma.ui.postMessage({
      type: 'selection-ids',
      data: {
        ids: selectedIds,
        count: selection.length,
      },
    });

    // Don't close the plugin automatically - let the user interact with it
    return;
  }

  if (msg.type === 'deselect') {
    // Clear the current selection
    figma.currentPage.selection = [];
    
    // Send updated selection data back to the UI
    figma.ui.postMessage({
      type: 'selection-ids',
      data: {
        ids: [],
        count: 0,
      },
    });
  }
};
