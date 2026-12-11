"use client";

import React, { createContext, useContext, useState, useMemo, useEffect, useCallback, ReactNode } from "react";
import { Product, ALL_PRODUCTS, LAHORE_AREAS, TIME_SLOTS, CARD_OCCASIONS } from "../data/products";
import {
  getTodayISO,
  formatDeliveryDate,
  isSlotAvailableOnDate,
  getDeliveryFee,
} from "@/lib/delivery";
import { normalizePakistaniPhone, CONTACT_PHONE } from "@/lib/site";
import { trackGaEvent, gaItem, gaItemsFromCart, cartValue } from "@/lib/analytics";

/** Per-item delivery/card choices captured on the product page. */
export interface CartItemCustomization {
  deliveryDate: string; // YYYY-MM-DD
  deliverySlot: string; // slot id
  area: string;
  cardOccasion: string;
  recipientName: string;
  cardMessage: string;
}

interface CartItem {
  product: Product;
  quantity: number;
  customization?: CartItemCustomization;
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (product: Product, quantity?: number, e?: React.MouseEvent, customization?: CartItemCustomization) => void;
  directOrderNow: (product: Product, e?: React.MouseEvent, customization?: CartItemCustomization) => void;
  updateQuantity: (productId: number | string, delta: number) => void;
  updateItemCustomization: (productId: number | string, customization: CartItemCustomization) => void;
  clearCart: () => void;
  totalCartCount: number;
  cartSubtotal: number;
  deliveryFee: number | null;
  orderTotal: number;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  checkoutStep: 1 | 2 | 3 | 4;
  setCheckoutStep: (step: 1 | 2 | 3 | 4) => void;
  quickViewProduct: Product | null;
  setQuickViewProduct: (product: Product | null) => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
  wishlist: (number | string)[];
  toggleWishlist: (productId: number | string, e?: React.MouseEvent) => void;

  // Checkout Form State
  senderName: string;
  setSenderName: (val: string) => void;
  senderPhone: string;
  setSenderPhone: (val: string) => void;
  recipientName: string;
  setRecipientName: (val: string) => void;
  recipientPhone: string;
  setRecipientPhone: (val: string) => void;
  selectedArea: string;
  setSelectedArea: (val: string) => void;
  selectedCity: string;
  setSelectedCity: (val: string) => void;
  streetAddress: string;
  setStreetAddress: (val: string) => void;
  deliveryDate: string; // YYYY-MM-DD
  setDeliveryDate: (val: string) => void;
  deliveryTimeSlot: string;
  setDeliveryTimeSlot: (val: string) => void;
  cardOccasion: string;
  setCardOccasion: (val: string) => void;
  cardMessage: string;
  setCardMessage: (val: string) => void;
  wantPhotoBeforeDispatch: boolean;
  setWantPhotoBeforeDispatch: (val: boolean) => void;
  paymentMethod: "bank" | "wallet" | "whatsapp";
  setPaymentMethod: (val: "bank" | "wallet" | "whatsapp") => void;
  placedOrderId: string;
  handlePlaceOrder: () => void;
  generateWhatsAppMessage: () => string;
  /** Load a cart item's customization into the checkout form (for "Edit"). */
  loadCustomizationIntoCheckout: (c: CartItemCustomization) => void;
  /** First available slot id for a given date (Lahore cutoffs). */
  firstAvailableSlot: (isoDate: string) => string;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const CART_KEY = "lb-cart-v1";
const FORM_KEY = "lb-checkout-form-v1";

function defaultCustomization(): CartItemCustomization {
  const today = getTodayISO();
  return {
    deliveryDate: today,
    deliverySlot: "",
    area: "",
    cardOccasion: "",
    recipientName: "",
    cardMessage: "",
  };
}

function loadCart(): CartItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(CART_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function loadForm(): Partial<Record<string, string | boolean>> {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(FORM_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(() => loadCart());
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState<1 | 2 | 3 | 4>(1);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [wishlist, setWishlist] = useState<(number | string)[]>([]);

  // Form states (restored from localStorage where available)
  const savedForm = useMemo(() => loadForm(), []);
  const [senderName, setSenderName] = useState(String(savedForm.senderName ?? ""));
  const [senderPhone, setSenderPhone] = useState(String(savedForm.senderPhone ?? ""));
  const [recipientName, setRecipientName] = useState(String(savedForm.recipientName ?? ""));
  const [recipientPhone, setRecipientPhone] = useState(String(savedForm.recipientPhone ?? ""));
  // Lahore only: drop a saved Islamabad area or city from an older visit.
  const savedArea = String(savedForm.selectedArea ?? "");
  const [selectedArea, setSelectedArea] = useState(savedArea.includes("Islamabad") ? "" : savedArea);
  const [selectedCity, setSelectedCity] = useState("Lahore");
  const [streetAddress, setStreetAddress] = useState(String(savedForm.streetAddress ?? ""));
  const [deliveryDate, setDeliveryDate] = useState(String(savedForm.deliveryDate ?? getTodayISO()));
  const [deliveryTimeSlot, setDeliveryTimeSlot] = useState(
    String(savedForm.deliveryTimeSlot ?? "")
  );
  const [cardOccasion, setCardOccasion] = useState(String(savedForm.cardOccasion ?? ""));
  const [cardMessage, setCardMessage] = useState(
    String(savedForm.cardMessage ?? "Wishing you a day as radiant and beautiful as these blooms!")
  );
  const [wantPhotoBeforeDispatch, setWantPhotoBeforeDispatch] = useState(
    savedForm.wantPhotoBeforeDispatch !== false
  );
  const [paymentMethod, setPaymentMethod] = useState<"bank" | "wallet" | "whatsapp">(
    (["bank", "wallet", "whatsapp"].includes(String(savedForm.paymentMethod))
      ? savedForm.paymentMethod
      : "bank") as "bank" | "wallet" | "whatsapp"
  );
  const [placedOrderId, setPlacedOrderId] = useState("");

  // Persist cart + form to localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch { /* ignore */ }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        FORM_KEY,
        JSON.stringify({
          senderName, senderPhone, recipientName, recipientPhone,
          selectedArea, selectedCity, streetAddress, deliveryDate, deliveryTimeSlot,
          cardOccasion, cardMessage, wantPhotoBeforeDispatch, paymentMethod,
        })
      );
    } catch { /* ignore */ }
  }, [senderName, senderPhone, recipientName, recipientPhone, selectedArea, selectedCity, streetAddress, deliveryDate, deliveryTimeSlot, cardOccasion, cardMessage, wantPhotoBeforeDispatch, paymentMethod]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3200);
  };

  const loadCustomizationIntoCheckout = useCallback((c: CartItemCustomization) => {
    setDeliveryDate(c.deliveryDate);
    setDeliveryTimeSlot(c.deliverySlot);
    setSelectedArea(c.area);
    setCardOccasion(c.cardOccasion);
    if (c.recipientName) setRecipientName(c.recipientName);
    if (c.cardMessage) setCardMessage(c.cardMessage);
  }, []);

  const firstAvailableSlot = useCallback((isoDate: string): string => {
    return TIME_SLOTS.find((s) => isSlotAvailableOnDate(s.id, isoDate))?.id ?? TIME_SLOTS[0].id;
  }, []);

  const addToCart = (product: Product, quantity = 1, e?: React.MouseEvent, customization?: CartItemCustomization) => {
    if (e) e.stopPropagation();
    const custom = customization ?? defaultCustomization();
    setCart((prev) => {
      const existing = prev.find((item) => String(item.product.id) === String(product.id));
      if (existing) {
        return prev.map((item) =>
          String(item.product.id) === String(product.id)
            ? { ...item, quantity: item.quantity + quantity, customization: custom }
            : item
        );
      }
      return [...prev, { product, quantity, customization: custom }];
    });
    // GA4: item added to the bag
    trackGaEvent("add_to_cart", {
      currency: "PKR",
      value: product.price * quantity,
      items: [gaItem(product, quantity)],
    });
    // Carry product-page choices into the checkout form
    if (customization) {
      loadCustomizationIntoCheckout(customization);
    }
    showToast(`Added "${product.title.split("–")[0].split(".")[0].trim()}" to Bag!`);
  };

  const directOrderNow = (product: Product, e?: React.MouseEvent, customization?: CartItemCustomization) => {
    if (e) e.stopPropagation();
    const custom = customization ?? defaultCustomization();
    const alreadyInCart = cart.some((item) => String(item.product.id) === String(product.id));
    setCart((prev) => {
      const existing = prev.find((item) => String(item.product.id) === String(product.id));
      if (existing) {
        return prev.map((item) =>
          String(item.product.id) === String(product.id)
            ? { ...item, customization: custom }
            : item
        );
      }
      return [...prev, { product, quantity: 1, customization: custom }];
    });
    if (customization) {
      loadCustomizationIntoCheckout(customization);
    }
    // GA4: "Order Now" adds the item (when new) and goes straight into
    // checkout (step 2), so it counts as both add_to_cart and begin_checkout.
    if (!alreadyInCart) {
      trackGaEvent("add_to_cart", {
        currency: "PKR",
        value: product.price,
        items: [gaItem(product, 1)],
      });
    }
    const checkoutLines = alreadyInCart ? cart : [...cart, { product, quantity: 1, customization: custom }];
    trackGaEvent("begin_checkout", {
      currency: "PKR",
      value: cartValue(checkoutLines),
      items: gaItemsFromCart(checkoutLines),
    });
    setIsCartOpen(true);
    setCheckoutStep(2);
  };

  const updateQuantity = (productId: number | string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (String(item.product.id) === String(productId)) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const updateItemCustomization = (productId: number | string, customization: CartItemCustomization) => {
    setCart((prev) =>
      prev.map((item) =>
        String(item.product.id) === String(productId) ? { ...item, customization } : item
      )
    );
  };

  const clearCart = () => setCart([]);

  const toggleWishlist = (productId: number | string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setWishlist((prev) => {
      const exists = prev.some((id) => String(id) === String(productId));
      if (exists) {
        showToast("Removed from Wishlist");
        return prev.filter((id) => String(id) !== String(productId));
      } else {
        showToast("Saved to Wishlist ❤️");
        return [...prev, productId];
      }
    });
  };

  const cartSubtotal = useMemo(() => {
    return cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  }, [cart]);

  const totalCartCount = useMemo(() => {
    return cart.reduce((acc, item) => acc + item.quantity, 0);
  }, [cart]);

  const deliveryFee = useMemo(() => getDeliveryFee(selectedArea).fee, [selectedArea]);
  const orderTotal = useMemo(() => cartSubtotal + (deliveryFee ?? 0), [cartSubtotal, deliveryFee]);

  const handlePlaceOrder = () => {
    const randomId = `FLB-${Math.floor(100000 + Math.random() * 900000)}`;
    // GA4: the order is placed at this point — an order ID is created, the
    // confirmation (step 4) is shown and the order is saved to Sanity below.
    // Fire `purchase` here only: never on page load, never on a failed save.
    trackGaEvent("purchase", {
      transaction_id: randomId,
      currency: "PKR",
      value: orderTotal,
      items: gaItemsFromCart(cart),
    });
    setPlacedOrderId(randomId);
    setCheckoutStep(4);
    showToast(`Order Confirmed! ID: ${randomId}`);
    // Remember this order on the device so /track-order can pre-fill it later.
    try {
      const recent = JSON.parse(localStorage.getItem('lb_recent_orders') || '[]');
      const list = Array.isArray(recent) ? recent : [];
      list.unshift({ orderId: randomId, phone: senderPhone || '', placedAt: new Date().toISOString() });
      localStorage.setItem('lb_recent_orders', JSON.stringify(list.slice(0, 5)));
    } catch {
      /* ignore */
    }
    // Save the order to Sanity so it appears in the /admin dashboard.
    // Fire-and-forget: the WhatsApp flow is the primary channel, so a save
    // failure must never block the customer.
    try {
      const payload = {
        orderId: randomId,
        senderName,
        senderPhone,
        recipientName,
        recipientPhone,
        streetAddress,
        area: selectedArea,
        deliveryDate,
        deliveryTimeSlot,
        cardOccasion,
        cardMessage,
        paymentMethod,
        subtotal: cartSubtotal,
        deliveryFee: deliveryFee ?? 0,
        total: orderTotal,
        wantPhotoBeforeDispatch,
        items: cart.map((item) => ({
          title: item.product.title,
          slug: item.product.slug,
          price: item.product.price,
          quantity: item.quantity,
          deliveryDate: item.customization?.deliveryDate || deliveryDate,
          deliverySlot: item.customization?.deliverySlot || deliveryTimeSlot,
          area: item.customization?.area || selectedArea,
          cardOccasion: item.customization?.cardOccasion || cardOccasion,
          recipientName: item.customization?.recipientName || recipientName,
          cardMessage: item.customization?.cardMessage || cardMessage,
        })),
      };
      fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      }).catch((e) => console.error('Order save failed:', e));
    } catch (e) {
      console.error('Order save failed:', e);
    }
  };

  const generateWhatsAppMessage = () => {
    const slotLabel = TIME_SLOTS.find((s) => s.id === deliveryTimeSlot)?.label ?? deliveryTimeSlot;
    const feeInfo = getDeliveryFee(selectedArea);
    const itemsList = cart
      .map((item) => {
        const c = item.customization;
        const extra = c
          ? ` [${formatDeliveryDate(c.deliveryDate)}, ${TIME_SLOTS.find((s) => s.id === c.deliverySlot)?.label ?? c.deliverySlot}, ${c.area}]`
          : "";
        const productLink = item.product.slug ? `https://lahorebouquet.com/products/${item.product.slug}` : "";
        return `• ${item.product.title.split("–")[0].trim()} (Qty: ${item.quantity}) - Rs. ${(item.product.price * item.quantity).toLocaleString()}${extra}${productLink ? `\n  Link: ${productLink}` : ""}`;
      })
      .join("\n");

    const senderPhoneNorm = normalizePakistaniPhone(senderPhone) ?? senderPhone;
    const recipientPhoneNorm = normalizePakistaniPhone(recipientPhone) ?? recipientPhone;

    const text =
      `🌸 *NEW LAHORE BOUQUET ORDER - #${placedOrderId || "DIRECT"}*\n\n` +
      `*Order Total:* Rs. ${orderTotal.toLocaleString()} (Delivery: ${feeInfo.label})\n\n` +
      `*Selected Items:*\n${itemsList}\n\n` +
      `*Delivery Area:* ${selectedArea}\n` +
      `*Street Address:* ${streetAddress || "Not specified"}\n` +
      `*Recipient:* ${recipientName || "Self"} (${recipientPhoneNorm || "N/A"})\n` +
      `*Sender:* ${senderName || "Valued Customer"} (${senderPhoneNorm || "N/A"})\n` +
      `*Delivery Date:* ${formatDeliveryDate(deliveryDate)}\n` +
      `*Delivery Time:* ${slotLabel}\n` +
      `*Occasion Card:* ${cardOccasion}\n` +
      `*Card Message:* "${cardMessage}"\n` +
      `*Photo/Video Before Dispatch:* ${wantPhotoBeforeDispatch ? "YES PLEASE" : "No"}\n` +
      `*Payment Method:* ${paymentMethod.toUpperCase()}\n\n` +
      `Please confirm order preparation! ✨`;

    return encodeURIComponent(text);
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        directOrderNow,
        updateQuantity,
        updateItemCustomization,
        clearCart,
        totalCartCount,
        cartSubtotal,
        deliveryFee,
        orderTotal,
        isCartOpen,
        setIsCartOpen,
        checkoutStep,
        setCheckoutStep,
        quickViewProduct,
        setQuickViewProduct,
        toastMessage,
        showToast,
        wishlist,
        toggleWishlist,
        senderName,
        setSenderName,
        senderPhone,
        setSenderPhone,
        recipientName,
        setRecipientName,
        recipientPhone,
        setRecipientPhone,
        selectedArea,
        setSelectedArea,
        selectedCity,
        setSelectedCity,
        streetAddress,
        setStreetAddress,
        deliveryDate,
        setDeliveryDate,
        deliveryTimeSlot,
        setDeliveryTimeSlot,
        cardOccasion,
        setCardOccasion,
        cardMessage,
        setCardMessage,
        wantPhotoBeforeDispatch,
        setWantPhotoBeforeDispatch,
        paymentMethod,
        setPaymentMethod,
        placedOrderId,
        handlePlaceOrder,
        generateWhatsAppMessage,
        loadCustomizationIntoCheckout,
        firstAvailableSlot,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
