import { products, getProduct } from "../../data/products.js";
import { formatCurrency } from "../utils/money.js";
import { cart, removeFromCart, updateDeliveryOption } from "../../data/cart.js";
import { hello } from "https://unpkg.com/supersimpledev@1.0.1/hello.esm.js";
import dayjs from "https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js";
import {
  deliveryOptions,
  getDeliveryOption,
  calculateDeliveryDate,
} from "../../data/deliveryOptions.js";
import { renderPaymentSummary } from "./paymentSummary.js";
import { renderCheckoutHeader } from "./checkoutHeader.js";

export function renderOrderSummary() {
  let cartSummaryHTML = "";

  cart.forEach((cartItem) => {
    const productId = cartItem.productId;

    const matchingProduct = getProduct(productId);

    const deliveryOptionId = cartItem.deliveryOptionId;

    const deliveryOption = getDeliveryOption(deliveryOptionId);

    // const today = dayjs();
    // const deliveryDate = today.add(deliveryOption.deliveryDays, "days");
    // const dateString = deliveryDate.format("dddd, MMMM D");
    const dateString = calculateDeliveryDate(deliveryOption);

    cartSummaryHTML += `
      <div class="cart-item-container js-cart-item-container-${
        matchingProduct.id
      }">
      <div class="delivery-date">Delivery date: ${dateString}</div>

      <div class="cart-item-details-grid">
          <img
          class="product-image"
          src="${matchingProduct.image}"
          />

          <div class="cart-item-details">
          <div class="product-name">
              ${matchingProduct.name}
          </div>
          <div class="product-price">$${formatCurrency(
            matchingProduct.priceCents
          )}</div>
          <div class="product-quantity">
              <span> Quantity: <span class="quantity-label">${
                cartItem.quantity
              }</span> </span>
              <span class="update-quantity-link link-primary js-update-link" data-product-id="${
                matchingProduct.id
              }">
              Update
              <input class="quantity-input">
              <span class="link-primary save-quantity-link js-save-q">Save</span>
              </span>
              <span class="delete-quantity-link link-primary js-delete-link" data-product-id="${
                matchingProduct.id
              }">
              Delete
              </span>
          </div>
          </div>

          <div class="delivery-options">
          <div class="delivery-options-title">
              Choose a delivery option:
          </div>
          ${deliveryOptionsHTML(matchingProduct, cartItem)}
          </div>
      </div>
      </div>
      `;
  });

  function deliveryOptionsHTML(matchingProduct, cartItem) {
    let html = ``;

    deliveryOptions.forEach((deliveryOption) => {
      const dateString = calculateDeliveryDate(deliveryOption);
      const priceString =
        deliveryOption.priceCents === 0
          ? "FREE"
          : `$${formatCurrency(deliveryOption.priceCents)} -`;

      const isChecked = deliveryOption.id === cartItem.deliveryOptionId;

      html += `
        <div class="delivery-option js-delivery-option" data-product-id="${
          matchingProduct.id
        }" data-delivery-option-id="${deliveryOption.id}">
            <input
            type="radio"
            ${isChecked ? "checked" : ""}
            class="delivery-option-input"
            name="delivery-option-${matchingProduct.id}"
            />
            <div>
            <div class="delivery-option-date">${dateString}</div>
            <div class="delivery-option-price">${priceString} Shipping</div>
            </div>
      </div>`;
    });

    return html;
  }

  document.querySelector(".js-order-summary").innerHTML = cartSummaryHTML;

  document.querySelectorAll(".js-update-link").forEach((ulink) => {
    ulink.addEventListener("click", () => {
      const productId = ulink.dataset.productId;
      const container = document.querySelector(
        ".js-cart-item-container-${productId}"
      );
      //Prefill input with current quantity and focus it
      const currentQty = container.querySelector(".quantity-label").textContent;
      const input = container.querySelector(".quantity-input");
      input.value = currentQty;
      input.focus();
      container.classList.add("is-editing-quanity");
    });
  });

  function saveQuantity(container) {
    //Extract Product ID from container class
    const match = container.className.match(/js-cart-item-container-(\S+)/);
    const productId = match ? match[1] : null;
    if (!productId) return;
  }

  // Get the value inside quantity input within this container and convert to number
  let newValue = container.querySelector(".quantity-input").value;
  newValue = Number(newValue);

  //Validate newValue (keep existing upper bound)
  if (Number.isNaN(newValue) || newValue < 1 || newValue > 999) return;

  document.querySelectorAll(".js-delete-link").forEach((link) => {
    link.addEventListener("click", () => {
      const productId = link.dataset.productId;
      removeFromCart(productId);

      renderOrderSummary();
      renderPaymentSummary();
      renderCheckoutHeader();
    });
  });

  document.querySelectorAll(".js-delivery-option").forEach((element) => {
    element.addEventListener("click", () => {
      const { productId, deliveryOptionId } = element.dataset;
      updateDeliveryOption(productId, deliveryOptionId);
      renderOrderSummary();
      renderPaymentSummary();
    });
  });
}

renderOrderSummary();
