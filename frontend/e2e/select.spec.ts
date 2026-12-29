// Single selection and hover (§5.4, §3.14)
// on flight_modes's root.
import { test } from "@playwright/test";
import { clickWire, drop, expect, openPath, selected, shot, wirePoint } from "./fixtures";

test.beforeEach(async ({ page }) => {
  await drop(page, "flight_modes");
});

test("a block alone is selected, its incident wires cased", async ({ page }) => {
  await page.locator('g.block[data-id="plant"]').click();
  await expect(page.locator('g.block.selected[data-id="plant"]')).toHaveCount(1);
  await expect(selected(page)).toHaveCount(1);
  // the 7 wires at plant, five to sensing and two from actuators, and no casing on any other
  await expect(page.locator("path.casing.incident")).toHaveCount(7);
  await expect(page.locator("path.casing")).toHaveCount(7);
  await shot(page, "flight_modes", "", "select");
});

test("a wire is selected and its two port squares marked", async ({ page }) => {
  await clickWire(page, "sensing|in|h");
  await expect(page.locator('path.wire.selected[data-wire="sensing|in|h"]')).toHaveCount(1);
  await expect(page.locator("rect.port.marked")).toHaveCount(2);
  await expect(page.locator('rect.port.marked[data-port="plant|out|h"]')).toHaveCount(1);
  await expect(page.locator('rect.port.marked[data-port="sensing|in|h"]')).toHaveCount(1);
  // the wire and its casing
  await expect(page.locator("svg.canvas .selected")).toHaveCount(2);
  await expect(page.locator('path.casing.selected[data-wire="sensing|in|h"]')).toHaveCount(1);
});

test("a port square and a pin are each selected alone", async ({ page }) => {
  await page.locator('rect.port[data-port="plant|out|V"]').click();
  await expect(page.locator('rect.port.selected[data-port="plant|out|V"]')).toHaveCount(1);
  await expect(selected(page)).toHaveCount(1);
  await page.locator('g.block[data-id="⟨in⟩h_ref"]').click();
  await expect(page.locator('g.block.selected[data-id="⟨in⟩h_ref"]')).toHaveCount(1);
  await expect(selected(page)).toHaveCount(1);
});

test("Escape and a background click clear the selection", async ({ page }) => {
  await page.locator('g.block[data-id="plant"]').click();
  await expect(selected(page)).toHaveCount(1);
  await page.keyboard.press("Escape");
  await expect(selected(page)).toHaveCount(0);
  // the pointer still rests on plant, whose wires keep only hover's half-strength casing
  await expect(page.locator("path.casing.incident")).toHaveCount(0);
  await expect(page.locator("path.casing.incident-hover")).toHaveCount(7);

  await page.locator('g.block[data-id="plant"]').click();
  await expect(selected(page)).toHaveCount(1);
  const box = (await page.locator("svg.canvas").boundingBox())!;
  await page.mouse.click(box.x + 6, box.y + 6);
  await expect(selected(page)).toHaveCount(0);
});

test("hovering a block marks it", async ({ page }) => {
  await page.locator('g.block[data-id="sensing"]').hover();
  await expect(page.locator('g.block.hover[data-id="sensing"]')).toHaveCount(1);
  await expect(page.locator("svg.canvas .hover")).toHaveCount(1);
});

test("hovering a wire marks it and its two port squares at half strength", async ({ page }) => {
  const at = await wirePoint(page, "sensing|in|h");
  await page.mouse.move(at.x, at.y);
  await expect(page.locator('path.wire.hover[data-wire="sensing|in|h"]')).toHaveCount(1);
  await expect(page.locator("path.wire.hover")).toHaveCount(1);
  await expect(page.locator("rect.port.marked-hover")).toHaveCount(2);
  await expect(page.locator('rect.port.marked-hover[data-port="plant|out|h"]')).toHaveCount(1);
  await expect(page.locator('rect.port.marked-hover[data-port="sensing|in|h"]')).toHaveCount(1);
  await expect(page.locator("rect.port.marked")).toHaveCount(0);
});

test("a child block's hover title is its path and qualified name on two lines", async ({ page }) => {
  // the qualified name is plant's `type`, as its `types` row names it
  expect(await page.locator('g.block[data-id="plant"] > title').textContent()).toBe("plant\nRedstoneExamples.Longitudinal");
});

test("the hover titles: a port's its path, at the root and below, a pin's its name, a wire's its two ends", async ({ page }) => {
  const title = (sel: string) => page.locator(`${sel} > title`).textContent();
  expect(await title('rect.port[data-port="plant|out|h"]')).toBe("plant/h");
  expect(await title('path.wire-hit[data-hit="sensing|in|h"]')).toBe("plant/h → sensing/h");
  await openPath(page, "sensing");
  expect(await title('rect.port[data-port="sensing/imu|in|q"]')).toBe("sensing/imu/q");
  expect(await title('g.block.pin[data-id="⟨in⟩q"]')).toBe("q");
  expect(await title('path.wire-hit[data-hit="sensing/imu|in|q"]')).toBe("q (level input) → sensing/imu/q");
});
