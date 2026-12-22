export function getExpandedServiceCardHeight(
  collapsedCardHeight: number,
  collapsedDescriptionHeight: number,
  expandedDescriptionHeight: number,
) {
  return (
    collapsedCardHeight +
    Math.max(0, expandedDescriptionHeight - collapsedDescriptionHeight)
  );
}
