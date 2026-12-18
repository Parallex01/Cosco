const CART_STORAGE_KEY = "kohinoor-cart";

function saveCart(items) {
  window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  return items;
}

export function readCart() {
  try {
    const storedCart = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!storedCart) {
      return [];
    }

    const items = JSON.parse(storedCart);
    if (!Array.isArray(items)) {
      throw new TypeError("Saved cart data must be an array.");
    }

    return items.map((item) => {
      if (
        !item ||
        typeof item.id !== "string" ||
        typeof item.name !== "string" ||
        typeof item.price !== "string" ||
        typeof item.image !== "string" ||
        !Number.isInteger(item.quantity) ||
        item.quantity < 1
      ) {
        throw new TypeError("Saved cart contains an invalid item.");
      }

      return item;
    });
  } catch (error) {
    console.error("Unable to read the saved Kohinoor cart.", error);
    return [];
  }
}

export function addCartItem(item) {
  if (!item || !item.name || !item.price || !item.image) {
    throw new TypeError("A cart item must include a name, price, and image.");
  }

  const id = String(item.id ?? item.name);
  const items = readCart();
  const existingItem = items.find((cartItem) => cartItem.id === id);

  if (existingItem) {
    return saveCart(
      items.map((cartItem) =>
        cartItem.id === id
          ? { ...cartItem, quantity: cartItem.quantity + 1 }
          : cartItem
      )
    );
  }

  return saveCart([
    ...items,
    {
      id,
      name: item.name,
      category: item.category || "Kohinoor Collection",
      price: String(item.price),
      image: item.image,
      imageAlt: item.imageAlt || item.name,
      description: item.description || "",
      quantity: 1,
    },
  ]);
}

export function updateCartItemQuantity(id, quantity) {
  const nextQuantity = Math.max(1, Math.floor(quantity));

  return saveCart(
    readCart().map((item) =>
      item.id === id ? { ...item, quantity: nextQuantity } : item
    )
  );
}

export function removeCartItem(id) {
  return saveCart(readCart().filter((item) => item.id !== id));
}

export function getCartCount(items) {
  return items.reduce((count, item) => count + item.quantity, 0);
}

export function getCartSubtotal(items) {
  return items.reduce((subtotal, item) => {
    const price = Number(item.price.replace(/[^\d]/g, ""));
    return subtotal + price * item.quantity;
  }, 0);
}

export function formatINR(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}
