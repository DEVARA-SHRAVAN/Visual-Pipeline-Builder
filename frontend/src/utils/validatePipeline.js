export const validatePipeline = (nodes, edges) => {
  // 1. Check output node exists
  const hasOutputNode = nodes.some(
    (node) =>
      node.type === "customOutput" ||
      node.type === "output" ||
      node.type === "outputNode"
  );

  if (!hasOutputNode) {
    return {
      isValid: false,
      message: "No Output node found",
    };
  }

  // 2. Check output node is connected
  const outputNodeIds = nodes
    .filter(
      (n) =>
        n.type === "customOutput" ||
        n.type === "output" ||
        n.type === "outputNode"
    )
    .map((n) => n.id);

  const isConnected = edges.some((e) =>
    outputNodeIds.includes(e.target)
  );

  if (!isConnected) {
    return {
      isValid: false,
      message: "Output node is not connected",
    };
  }

  return { isValid: true };
};
