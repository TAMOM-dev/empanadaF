import { Builder, By, until } from "selenium-webdriver";
import edge from "selenium-webdriver/edge.js";


const BASE_URL = "http://localhost:5173"; // 
const WAIT_TIMEOUT = 10000; 

// =============================================================================
// HELPERS
// =============================================================================

async function getDriver() {
  const options = new edge.Options();
  const driver = await new Builder()
    .forBrowser("edge")
    .setEdgeOptions(options)
    .build();
  await driver.get(BASE_URL);
  return driver;
}

async function openAddModal(driver) {
  const addCard = await driver.wait(
    until.elementLocated(By.xpath("//*[contains(text(), 'Add Product')]")),
    WAIT_TIMEOUT
  );
  await addCard.click();
  await driver.wait(
    until.elementLocated(By.xpath("//h2[contains(text(), 'Add Product')]")),
    WAIT_TIMEOUT
  );
}

async function fillProductForm(driver, name, price) {
  const nameInput = await driver.findElement(By.css("input[placeholder='Name']"));
  const priceInput = await driver.findElement(By.css("input[placeholder='Price']"));
  await nameInput.clear();
  await nameInput.sendKeys(name);
  await priceInput.clear();
  await priceInput.sendKeys(String(price));
}

async function submitAddForm(driver) {
  const btn = await driver.findElement(
    By.xpath("//button[@type='submit' and contains(text(), 'Add')]")
  );
  await btn.click();
}

async function submitEditForm(driver) {
  const btn = await driver.findElement(
    By.xpath("//button[@type='submit' and contains(text(), 'Save')]")
  );
  await btn.click();
}

async function addProduct(driver, name, price) {
  await openAddModal(driver);
  await fillProductForm(driver, name, price);
  await submitAddForm(driver);
  await driver.wait(
    until.elementLocated(By.xpath(`//*[contains(text(), '${name}')]`)),
    WAIT_TIMEOUT
  );
}

async function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}


let passed = 0;
let failed = 0;

async function test(name, fn) {
  const driver = await getDriver();
  try {
    await fn(driver);
    console.log(`  ✅ PASS — ${name}`);
    passed++;
  } catch (err) {
    console.log(`  ❌ FAIL — ${name}`);
    console.log(`     ${err.message}`);
    failed++;
  } finally {
    await driver.quit();
  }
}

// =============================================================================
// TEST CASE 1 — ADD A PRODUCT
// Happy end: product card appears after submitting valid form
// Negative: empty fields show validation errors
// Limit: product name with 100 characters is accepted
// =============================================================================

async function runAddProductTests() {
  console.log("\n📦 Test Case 1 — Add Product");

  await test("Happy end — valid name and price adds a product card", async (driver) => {
    await openAddModal(driver);
    await fillProductForm(driver, "Pizza Margherita", 12.99);
    await submitAddForm(driver);

    await driver.wait(
      until.elementLocated(By.xpath("//*[contains(text(), 'Pizza Margherita')]")),
      WAIT_TIMEOUT
    );
    const price = await driver.findElement(By.xpath("//*[contains(text(), '$12.99')]"));
    if (!price) throw new Error("Price not displayed correctly");
  });

  await test("Negative — empty fields show validation errors", async (driver) => {
    await openAddModal(driver);
    await submitAddForm(driver);

    const nameError = await driver.findElement(
      By.xpath("//*[contains(text(), 'Name is required')]")
    );
    const priceError = await driver.findElement(
      By.xpath("//*[contains(text(), 'Price is required')]")
    );

    const nameVisible = await nameError.isDisplayed();
    const priceVisible = await priceError.isDisplayed();

    if (!nameVisible) throw new Error("Name error not shown");
    if (!priceVisible) throw new Error("Price error not shown");

    const modal = await driver.findElement(
      By.xpath("//h2[contains(text(), 'Add Product')]")
    );
    if (!(await modal.isDisplayed())) throw new Error("Modal closed despite errors");
  });

  await test("Limit — product name with 100 characters is accepted", async (driver) => {
    const longName = "A".repeat(100);
    await openAddModal(driver);
    await fillProductForm(driver, longName, 5.0);
    await submitAddForm(driver);

    await driver.wait(
      until.elementLocated(By.xpath(`//*[contains(text(), '${"A".repeat(20)}')]`)),
      WAIT_TIMEOUT
    );
  });
}

// =============================================================================
// TEST CASE 2 — DELETE A PRODUCT
// Happy end: product disappears from the list
// Negative: closing the edit modal does not delete the product
// Limit: deleting the last product shows the empty state
// =============================================================================

async function runDeleteProductTests() {
  console.log("\n🗑️  Test Case 2 — Delete Product");

  await test("Happy end — product card disappears after deleting", async (driver) => {
    await addProduct(driver, "Burger", 8.5);

    const deleteBtn = await driver.findElement(
      By.xpath(
        "//h3[contains(text(), 'Burger')]/ancestor::div[contains(@class,'rounded-xl')]//button[contains(text(),'Delete')]"
      )
    );
    await deleteBtn.click();

    await driver.wait(
      until.stalenessOf(
        await driver.findElement(By.xpath("//*[contains(text(), 'Burger')]")).catch(() => ({
          then: (_, r) => r(),
        }))
      ),
      WAIT_TIMEOUT
    ).catch(() => {});

    await sleep(300);
    const cards = await driver.findElements(
      By.xpath("//*[contains(text(), 'Burger')]")
    );
    if (cards.length > 0) throw new Error("Product was not deleted from the list");
  });

  await test("Negative — closing edit modal does not delete the product", async (driver) => {
    await addProduct(driver, "Pasta", 10.0);

    const editBtn = await driver.findElement(
      By.xpath(
        "//h3[contains(text(), 'Pasta')]/ancestor::div[contains(@class,'rounded-xl')]//button[contains(text(),'Edit')]"
      )
    );
    await editBtn.click();

    await driver.wait(
      until.elementLocated(By.xpath("//h2[contains(text(), 'Edit Product')]")),
      WAIT_TIMEOUT
    );

    // Click outside the modal to close it
    const overlay = await driver.findElement(By.css(".fixed.inset-0"));
    await overlay.click();

    await sleep(300);
    const card = await driver.findElement(By.xpath("//*[contains(text(), 'Pasta')]"));
    if (!(await card.isDisplayed())) throw new Error("Product disappeared after closing modal");
  });

  await test("Limit — deleting the last product shows empty state", async (driver) => {
    await addProduct(driver, "OnlyItem", 3.0);

    const deleteBtn = await driver.findElement(
      By.xpath(
        "//h3[contains(text(), 'OnlyItem')]/ancestor::div[contains(@class,'rounded-xl')]//button[contains(text(),'Delete')]"
      )
    );
    await deleteBtn.click();

    const empty = await driver.wait(
      until.elementLocated(
        By.xpath("//*[contains(text(), 'No foods') or contains(text(), 'No products')]")
      ),
      WAIT_TIMEOUT
    );
    if (!(await empty.isDisplayed())) throw new Error("Empty state not shown");
  });
}

// =============================================================================
// TEST CASE 3 — EDIT A PRODUCT
// Happy end: updated name and price appear on the card
// Negative: saving with empty name shows validation error
// Limit: update price to minimum valid value 0.01
// =============================================================================

async function runEditProductTests() {
  console.log("\n✏️  Test Case 3 — Edit Product");

  await test("Happy end — updated name and price appear on the card", async (driver) => {
    await addProduct(driver, "Tacos", 7.0);

    const editBtn = await driver.findElement(
      By.xpath(
        "//h3[contains(text(), 'Tacos')]/ancestor::div[contains(@class,'rounded-xl')]//button[contains(text(),'Edit')]"
      )
    );
    await editBtn.click();

    await driver.wait(
      until.elementLocated(By.xpath("//h2[contains(text(), 'Edit Product')]")),
      WAIT_TIMEOUT
    );

    const nameInput = await driver.findElement(By.css("input[placeholder='Name']"));
    const priceInput = await driver.findElement(By.css("input[placeholder='Price']"));
    await nameInput.clear();
    await nameInput.sendKeys("Super Tacos");
    await priceInput.clear();
    await priceInput.sendKeys("9.99");

    await submitEditForm(driver);

    await driver.wait(
      until.elementLocated(By.xpath("//*[contains(text(), 'Super Tacos')]")),
      WAIT_TIMEOUT
    );
    const price = await driver.findElement(By.xpath("//*[contains(text(), '$9.99')]"));
    if (!price) throw new Error("Updated price not displayed");
  });

  await test("Negative — saving with empty name shows validation error", async (driver) => {
    await addProduct(driver, "Sushi", 15.0);

    const editBtn = await driver.findElement(
      By.xpath(
        "//h3[contains(text(), 'Sushi')]/ancestor::div[contains(@class,'rounded-xl')]//button[contains(text(),'Edit')]"
      )
    );
    await editBtn.click();

    await driver.wait(
      until.elementLocated(By.xpath("//h2[contains(text(), 'Edit Product')]")),
      WAIT_TIMEOUT
    );

    const nameInput = await driver.findElement(By.css("input[placeholder='Name']"));
    await nameInput.clear();
    await submitEditForm(driver);

    const error = await driver.findElement(
      By.xpath("//*[contains(text(), 'Name is required')]")
    );
    if (!(await error.isDisplayed())) throw new Error("Validation error not shown");
  });

  await test("Limit — update price to minimum valid value 0.01", async (driver) => {
    await addProduct(driver, "Water", 1.0);

    const editBtn = await driver.findElement(
      By.xpath(
        "//h3[contains(text(), 'Water')]/ancestor::div[contains(@class,'rounded-xl')]//button[contains(text(),'Edit')]"
      )
    );
    await editBtn.click();

    await driver.wait(
      until.elementLocated(By.xpath("//h2[contains(text(), 'Edit Product')]")),
      WAIT_TIMEOUT
    );

    const priceInput = await driver.findElement(By.css("input[placeholder='Price']"));
    await priceInput.clear();
    await priceInput.sendKeys("0.01");
    await submitEditForm(driver);

    const updatedPrice = await driver.wait(
      until.elementLocated(By.xpath("//*[contains(text(), '$0.01')]")),
      WAIT_TIMEOUT
    );
    if (!updatedPrice) throw new Error("Minimum price 0.01 was not saved");
  });
}

// =============================================================================
// TEST CASE 4 — SEARCH PRODUCTS
// Happy end: typing a name filters the list correctly
// Negative: searching a non-existent name shows no product cards
// Limit: search is case-insensitive
// =============================================================================

async function runSearchTests() {
  console.log("\n🔍 Test Case 4 — Search Products");

  async function addThreeProducts(driver) {
    await addProduct(driver, "Pizza", 12.99);
    await addProduct(driver, "Burger", 8.5);
    await addProduct(driver, "Pasta", 10.0);
  }

  await test("Happy end — searching 'Pizza' shows only the Pizza card", async (driver) => {
    await addThreeProducts(driver);

    const search = await driver.findElement(
      By.css("input[placeholder='Search products...']")
    );
    await search.sendKeys("Pizza");
    await sleep(300);

    const pizza = await driver.findElement(By.xpath("//*[contains(text(), 'Pizza')]"));
    if (!(await pizza.isDisplayed())) throw new Error("Pizza not visible");

    const burgers = await driver.findElements(By.xpath("//h3[contains(text(), 'Burger')]"));
    if (burgers.length > 0) throw new Error("Burger should not be visible");

    const pastas = await driver.findElements(By.xpath("//h3[contains(text(), 'Pasta')]"));
    if (pastas.length > 0) throw new Error("Pasta should not be visible");
  });

  await test("Negative — searching non-existent name shows no product cards", async (driver) => {
    await addThreeProducts(driver);

    const search = await driver.findElement(
      By.css("input[placeholder='Search products...']")
    );
    await search.sendKeys("XYZ_NOT_EXISTS");
    await sleep(300);

    const cards = await driver.findElements(
      By.xpath("//h3[contains(@class, 'font-semibold')]")
    );
    if (cards.length > 0) throw new Error("No cards should be visible for a non-matching search");
  });

  await test("Limit — search is case-insensitive", async (driver) => {
    await addThreeProducts(driver);

    const search = await driver.findElement(
      By.css("input[placeholder='Search products...']")
    );
    await search.sendKeys("pizza"); // lowercase
    await sleep(300);

    const result = await driver.findElement(By.xpath("//*[contains(text(), 'Pizza')]"));
    if (!(await result.isDisplayed())) throw new Error("Case-insensitive search failed");
  });
}

// =============================================================================
// TEST CASE 5 — PRICE VALIDATION
// Happy end: price with decimals is accepted and displayed as $X.XX
// Negative: price of 0 shows validation error
// Limit: very large price (999999.99) is accepted
// =============================================================================

async function runPriceValidationTests() {
  console.log("\n💰 Test Case 5 — Price Validation");

  await test("Happy end — decimal price saved and displayed as $X.XX", async (driver) => {
    await openAddModal(driver);
    await fillProductForm(driver, "Steak", 24.99);
    await submitAddForm(driver);

    const price = await driver.wait(
      until.elementLocated(By.xpath("//*[contains(text(), '$24.99')]")),
      WAIT_TIMEOUT
    );
    if (!(await price.isDisplayed())) throw new Error("Decimal price not displayed correctly");
  });

  await test("Negative — price of 0 shows validation error", async (driver) => {
    await openAddModal(driver);
    await fillProductForm(driver, "FreeItem", 0);
    await submitAddForm(driver);

    const error = await driver.findElement(
      By.xpath("//*[contains(text(), 'Price must be greater than 0')]")
    );
    if (!(await error.isDisplayed())) throw new Error("Validation error not shown for price = 0");
  });

  await test("Limit — very large price 999999.99 is accepted", async (driver) => {
    await openAddModal(driver);
    await fillProductForm(driver, "GoldPlate", 999999.99);
    await submitAddForm(driver);

    const price = await driver.wait(
      until.elementLocated(
        By.xpath("//*[contains(text(), '999999') or contains(text(), '999,999')]")
      ),
      WAIT_TIMEOUT
    );
    if (!price) throw new Error("Very large price was not accepted");
  });
}

// =============================================================================
// RUN ALL TESTS
// =============================================================================

(async () => {
  console.log("🚀 Running Food CRUD Selenium Tests\n");
  console.log("Make sure your dev server is running at:", BASE_URL);

  await runAddProductTests();
  await runDeleteProductTests();
  await runEditProductTests();
  await runSearchTests();
  await runPriceValidationTests();

  console.log(`\n=================================`);
  console.log(`  Results: ${passed} passed, ${failed} failed`);
  console.log(`=================================\n`);

  if (failed > 0) {
    throw new Error(`${failed} test(s) failed`);
}
})();