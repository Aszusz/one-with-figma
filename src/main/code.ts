import { PluginMsgs, type PluginMsg } from '../common/plugin-message';

export const main = (figma: PluginAPI, html: string) => {
  figma.showUI(html, { width: 300, height: 400 });

  figma.ui.onmessage = (msg: PluginMsg) => {
    switch (msg.type) {
      case PluginMsgs.type['plugin-ui/get-selection']:
        return handleGetSelection();
      case PluginMsgs.type['plugin-ui/deselect']:
        return handleDeselect();
      default:
        return;
    }
  };

  const handleGetSelection = () => {
    const selection = figma.currentPage.selection;
    const selectedIds = selection.map((node) => node.id);
    const msg = PluginMsgs.create['plugin-main/selection-ids']({
      ids: selectedIds,
      count: selection.length,
    });
    figma.ui.postMessage(msg);
  };

  const handleDeselect = () => {
    figma.currentPage.selection = [];
    const msg = PluginMsgs.create['plugin-main/selection-ids']({
      ids: [],
      count: 0,
    });
    figma.ui.postMessage(msg);
  };
};

if (typeof figma !== 'undefined') {
  main(figma, __html__);
}

export default main;
