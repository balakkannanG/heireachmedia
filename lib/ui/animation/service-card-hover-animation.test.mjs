import assert from "node:assert/strict";
import { test } from "node:test";
import { getExpandedServiceCardHeight } from "./service-card-hover-animation.ts";

test("expanded card height follows each card's actual description height", () => {
  const collapsedHeight = 440;
  const collapsedDescriptionHeight = 40;
  const expandedDescriptionHeights = [40, 64, 96, 144, 208];

  const expandedCardHeights = expandedDescriptionHeights.map((height) =>
    getExpandedServiceCardHeight(
      collapsedHeight,
      collapsedDescriptionHeight,
      height,
    ),
  );

  assert.deepEqual(expandedCardHeights, [440, 464, 496, 544, 608]);
  assert.ok(expandedCardHeights.every((height) => height >= collapsedHeight));
});

test("a shorter expanded description never collapses the card below its base height", () => {
  assert.equal(getExpandedServiceCardHeight(440, 80, 48), 440);
});
