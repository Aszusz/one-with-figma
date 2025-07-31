import { FigmaMsgs, type FigmaMsg } from '../common/figma-message';

figma.showUI(__html__, { width: 300, height: 400 });

figma.ui.onmessage = (msg: FigmaMsg) => {
  switch (msg.type) {
    case FigmaMsgs.type['get-selection']:
      return handleGetSelection();
    case FigmaMsgs.type['deselect']:
      return handleDeselect();
    default:
      return;
  }
};

const handleGetSelection = () => {
  const selection = figma.currentPage.selection;
  const selectedIds = selection.map((node) => node.id);
  const msg = FigmaMsgs.create['selection-ids']({
    ids: selectedIds,
    count: selection.length,
  });
  figma.ui.postMessage(msg);
};

const handleDeselect = () => {
  figma.currentPage.selection = [];
  const msg = FigmaMsgs.create['selection-ids']({
    ids: [],
    count: 0,
  });
  figma.ui.postMessage(msg);
};
