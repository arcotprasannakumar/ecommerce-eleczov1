const CART_STORAGE_KEY = "arcot-cart-items";
const ENQUIRY_STORAGE_KEY = "arcot-enquiry-items";

export const CART_CHANGED_EVENT = "arcot-cart-changed";
export const ENQUIRY_CHANGED_EVENT = "arcot-enquiry-changed";

function readCollection(storageKey) {
  if (typeof window === "undefined") return [];

  try {
    const parsed = JSON.parse(window.localStorage.getItem(storageKey) || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeCollection(storageKey, items, eventName) {
  if (typeof window === "undefined") return items;

  window.localStorage.setItem(storageKey, JSON.stringify(items));
  window.dispatchEvent(new Event(eventName));
  return items;
}

function getProductId(product = {}) {
  return (
    product.id ||
    product.referenceNo ||
    product.referenceNO ||
    product.code ||
    product.model ||
    product.title ||
    `item-${Date.now()}`
  );
}

function getNumericPrice(value) {
  const num = Number(String(value || "").replace(/[^\d.]/g, ""));
  return Number.isFinite(num) ? num : 0;
}

function getProductCode(product = {}) {
  return (
    product.referenceNo ||
    product.referenceNO ||
    product.code ||
    product.model ||
    product.modelName ||
    "—"
  );
}

function getDispatchText(product = {}) {
  return (
    product.dispatch || "From : Yeshwanthpur Warehouse , Bangalore"
  );
}

export function getCartItems() {
  return readCollection(CART_STORAGE_KEY);
}

export function getEnquiryItems() {
  return readCollection(ENQUIRY_STORAGE_KEY);
}

export function addCartItem({
  product,
  qty = 1,
  brandName = "",
  parentProduct = "",
  categorySlug = "",
} = {}) {
  if (!product) return getCartItems();

  const nextQty = Math.max(1, Number(qty) || 1);
  const cartItems = getCartItems();
  const id = getProductId(product);
  const existingIndex = cartItems.findIndex((item) => item.id === id);

  const nextItem = {
    id,
    title: product.title || "Product",
    code: getProductCode(product),
    image: product.image || "",
    price: getNumericPrice(product.price),
    oldPrice: getNumericPrice(product.oldPrice),
    discountLabel: product.discount || product.save || "0% OFF",
    qty: nextQty,
    dispatch: getDispatchText(product),
    expected: "Today",
    brandName,
    parentProduct,
    categorySlug,
  };

  if (existingIndex >= 0) {
    const updated = [...cartItems];
    updated[existingIndex] = {
      ...updated[existingIndex],
      ...nextItem,
      qty: updated[existingIndex].qty + nextQty,
    };
    return writeCollection(CART_STORAGE_KEY, updated, CART_CHANGED_EVENT);
  }

  return writeCollection(
    CART_STORAGE_KEY,
    [...cartItems, nextItem],
    CART_CHANGED_EVENT
  );
}

export function updateCartItemQuantity(id, qty) {
  const nextQty = Math.max(1, Number(qty) || 1);
  const updated = getCartItems().map((item) =>
    item.id === id ? { ...item, qty: nextQty } : item
  );
  return writeCollection(CART_STORAGE_KEY, updated, CART_CHANGED_EVENT);
}

export function removeCartItem(id) {
  const updated = getCartItems().filter((item) => item.id !== id);
  return writeCollection(CART_STORAGE_KEY, updated, CART_CHANGED_EVENT);
}

export function clearCartItems() {
  return writeCollection(CART_STORAGE_KEY, [], CART_CHANGED_EVENT);
}

export function addEnquiryItem({
  product,
  qty = 1,
  brandName = "",
  parentProduct = "",
  categorySlug = "",
  relatedSlug = "",
} = {}) {
  if (!product) return getEnquiryItems();

  const nextQty = Math.max(1, Number(qty) || 1);
  const enquiryItems = getEnquiryItems();
  const id = getProductId(product);
  const existingIndex = enquiryItems.findIndex((item) => item.id === id);

  const nextItem = {
    id,
    title: product.title || "Product",
    code: getProductCode(product),
    image: product.image || "",
    qty: nextQty,
    brandName,
    parentProduct,
    categorySlug,
    relatedSlug,
    dispatch: getDispatchText(product),
    price: product.price || "",
    oldPrice: product.oldPrice || "",
    discountLabel: product.discount || product.save || "",
  };

  if (existingIndex >= 0) {
    const updated = [...enquiryItems];
    updated[existingIndex] = {
      ...updated[existingIndex],
      ...nextItem,
      qty: updated[existingIndex].qty + nextQty,
    };
    return writeCollection(
      ENQUIRY_STORAGE_KEY,
      updated,
      ENQUIRY_CHANGED_EVENT
    );
  }

  return writeCollection(
    ENQUIRY_STORAGE_KEY,
    [...enquiryItems, nextItem],
    ENQUIRY_CHANGED_EVENT
  );
}

export function removeEnquiryItem(id) {
  const updated = getEnquiryItems().filter((item) => item.id !== id);
  return writeCollection(ENQUIRY_STORAGE_KEY, updated, ENQUIRY_CHANGED_EVENT);
}

export function updateEnquiryItemQuantity(id, qty) {
  const nextQty = Math.max(1, Number(qty) || 1);
  const updated = getEnquiryItems().map((item) =>
    item.id === id ? { ...item, qty: nextQty } : item
  );
  return writeCollection(ENQUIRY_STORAGE_KEY, updated, ENQUIRY_CHANGED_EVENT);
}

export function clearEnquiryItems() {
  return writeCollection(ENQUIRY_STORAGE_KEY, [], ENQUIRY_CHANGED_EVENT);
}
