import assert from "node:assert/strict";
import { test } from "node:test";
import gsap from "gsap";
import {
  addServiceCardRevealSequence,
  setInitialServiceCardState,
} from "./service-card-reveal-timeline.ts";

test("every card fades and rises in sequence, then scrubs back to hidden", () => {
  const cards = Array.from({ length: 8 }, () => ({
    autoAlpha: 1,
    y: 0,
    scale: 1,
    zIndex: 0,
  }));
  const timeline = gsap.timeline({ paused: true });
  const viewportHeight = 844;
  const headingDuration = 0.8;
  const revealDuration = 0.8;
  const cardGap = 0.45;

  setInitialServiceCardState(cards, viewportHeight);
  timeline.to({}, { duration: headingDuration });
  addServiceCardRevealSequence(timeline, cards);

  for (const card of cards) {
    assert.equal(card.autoAlpha, 0);
    assert.ok(Math.abs(card.y - viewportHeight * 1.1) < 0.001);
    assert.equal(card.scale, 0.5);
  }

  cards.forEach((card, index) => {
    const revealStart = headingDuration + index * (revealDuration + cardGap);
    timeline.seek(revealStart + revealDuration / 2);

    assert.equal(card.zIndex, index + 1);
    assert.ok(card.autoAlpha > 0 && card.autoAlpha < 1);
    assert.ok(card.y > 0 && card.y < viewportHeight * 1.1);
    assert.ok(card.scale > 0.5 && card.scale < 1);

    timeline.seek(revealStart + revealDuration);
    assert.equal(card.autoAlpha, 1);
    assert.equal(card.y, 0);
    assert.equal(card.scale, 1);
  });

  timeline.seek(0);
  for (const card of cards) {
    assert.equal(card.autoAlpha, 0);
    assert.ok(Math.abs(card.y - viewportHeight * 1.1) < 0.001);
    assert.equal(card.scale, 0.5);
  }

  timeline.kill();
});
