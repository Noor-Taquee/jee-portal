export function getPopoverId(id: string) {
  return `tip-${id}`;
}

export function getAnchorName(id: string) {
  return `--tip-${id}-pos-anchor`;
}

export function tooltipParent(id: string) {
  const popoverId = getPopoverId(id);
  const anchorName = getAnchorName(id);

  return {
    interestfor: popoverId,
    popoverTarget: popoverId,
    style: { anchorName: anchorName },
  };
}
