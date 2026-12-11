import { expect, test } from "@playwright/test";

test("focus sessions finish and missed answers can be retried", async ({ page }) => {
  await page.goto("/#/quiz/focus");
  const article = page.locator("article");
  for (let i = 0; i < 10; i++) {
    await article.locator("button[aria-pressed]").first().click();
    await page.getByRole("button", { name: "Check", exact: true }).click();
    await expect(article.getByRole("status")).toBeVisible();
    await page.getByRole("button", { name: i === 9 ? "Finish session" : "Next", exact: true }).click();
  }
  await expect(page.getByText("Session complete", { exact: true })).toBeVisible();
  const retry = page.getByRole("button", { name: /Retry missed/ });
  if (await retry.count()) {
    await retry.click();
    await expect(article).toBeVisible();
  }
});

test("flashcard reveal, keyboard rating, completion and due reviews", async ({ page }) => {
  await page.goto("/#/cards/oop");
  const size = Number((await page.locator("article .kicker").innerText()).match(/\/ (\d+)/)![1]);
  await expect(page.getByRole("button", { name: "Known", exact: true })).toBeDisabled();
  for (let i = 0; i < size; i++) {
    await page.getByRole("button", { name: "Reveal answer", exact: true }).click();
    await page.keyboard.press("2");
  }
  await expect(page.getByRole("heading", { name: "Deck complete" })).toBeVisible();
  await page.reload();
  await page.getByRole("button", { name: "Review due (0)" }).click();
  await expect(page.getByRole("heading", { name: "No cards due" })).toBeVisible();
});

test("mock saves answers, includes references and locks on submission", async ({ page }) => {
  await page.goto("/#/mock");
  await page.getByRole("button", { name: "Start the clock" }).click();
  await expect(page.getByRole("table")).toBeVisible();
  const answer = page.getByRole("textbox", { name: "Written 4 — JML answer" });
  await answer.fill("The caller establishes requires; the method guarantees ensures.");
  await page.reload();
  await expect(answer).toHaveValue(/caller establishes/);
  page.on("dialog", (dialog) => dialog.accept());
  await page.getByRole("button", { name: "Submit and reveal models" }).click();
  await expect(answer).toBeDisabled();
  await expect(page.getByText(/Attempt locked/)).toBeVisible();
  await page.getByRole("checkbox").first().check();
  await expect(page.getByText(/Weighted score/)).toContainText("1/12 rubric marks");
  await page.reload();
  await expect(answer).toBeDisabled();
});

test("expired mock locks and corrupt storage does not crash", async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem("eecs3311-study-guide-v1", JSON.stringify({ quiz: null, cards: [], notesRead: null, missed: null }));
    localStorage.setItem(
      "eecs3311-mock-v1",
      JSON.stringify({ startedAt: Date.now() - 121 * 60000, answers: {}, essays: { w1: "Saved answer" }, checks: {}, submitted: false }),
    );
  });
  await page.goto("/#/mock");
  await expect(page.getByRole("textbox").first()).toBeDisabled();
  await expect(page.getByText(/Attempt locked/)).toBeVisible();
});

test("blocked storage warns while the app remains usable", async ({ page }) => {
  await page.addInitScript(() => {
    Storage.prototype.setItem = () => {
      throw new Error("Storage blocked");
    };
  });
  await page.goto("/");
  await expect(page.getByText(/Browser storage is unavailable/)).toBeVisible();
  await page.getByRole("button", { name: "Toggle colour theme" }).click();
  await expect(page.locator("html")).toHaveClass("dark");
});

test("CFG suites combine outcomes and clear when changing programs", async ({ page }) => {
  await page.goto("/#/labs/cfg");
  await page.getByRole("button", { name: "Trace this input" }).click();
  await page.getByRole("button", { name: "Add input to coverage suite" }).click();
  await expect(page.getByRole("progressbar")).toHaveAttribute("value", "4");
  await page.getByRole("textbox", { name: "n", exact: true }).fill("-3");
  await page.getByRole("button", { name: "Trace this input" }).click();
  await page.getByRole("button", { name: "Add input to coverage suite" }).click();
  await expect(page.getByRole("progressbar")).toHaveAttribute("value", "6");
  await page.getByRole("button", { name: "printSum", exact: true }).click();
  await expect(page.getByRole("progressbar")).toHaveAttribute("value", "0");
});

test("search contains focus and restores it without consuming card shortcuts", async ({ page }) => {
  await page.goto("/#/cards");
  const opener = page.getByRole("button", { name: "Search /", exact: true });
  await opener.click();
  const dialog = page.getByRole("dialog");
  await expect(dialog.getByRole("textbox")).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(dialog.getByRole("button", { name: "Close search" })).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(dialog.getByRole("textbox")).toBeFocused();
  await dialog.getByRole("textbox").fill("visitor");
  await expect(dialog.getByRole("link").first()).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(opener).toBeFocused();
});

test("mobile study pages fit the viewport", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const route of ["/", "/quiz/focus", "/cards", "/labs/cfg", "/mock"]) {
    await page.goto(`/#${route}`);
    await expect(page.locator("main h1")).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  }
});


test("a card that becomes due on an open page is included on the first review click", async ({ page }) => {
  await page.goto("/#/cards/oop");
  await page.getByRole("button", { name: "Reveal answer", exact: true }).click();
  await page.getByRole("button", { name: "Again", exact: true }).click();
  await page.clock.install();
  await page.clock.fastForward(601000);
  await page.getByRole("button", { name: /Review due/ }).click();
  const text = await page.locator("article .kicker").innerText();
  // All cards are due: the first lapsed card plus cards never reviewed.
  const total = Number(text.match(/\/ (\d+)/)![1]);
  const allLabel = await page.getByRole("button", { name: /Shuffle all/ }).innerText();
  expect(total).toBe(Number(allLabel.match(/\((\d+)\)/)![1]));
});
