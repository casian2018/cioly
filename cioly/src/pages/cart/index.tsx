"use client";

import React, { useState, useEffect } from "react";
import Nav from "../../components/nav";
import Footer from "../../components/footer";

export default function CartPage() {
  const [cos, setCos] = useState<string[]>([]);
  const [pretTotal, setPretTotal] = useState<number>(0);

  useEffect(() => {
    // Check if window and localStorage are available (i.e. if running in the browser)
    if (typeof window !== "undefined") {
      const storedCos = localStorage.getItem("cos");
      if (storedCos) {
        setCos(JSON.parse(storedCos));
      }
    }
  }, []);

  useEffect(() => {
    updatePrices();
  }, [cos]);

  useEffect(() => {
    // Load PayPal script dynamically
    const script = document.createElement("script");
    script.src = "https://www.paypal.com/sdk/js?client-id=AWXxalmTzfj8C1jlxkYnEjy99XZoacJcTGVkK6g5OF1N29MgIdPstIcPrvzY6FuKoqb7q32wnBmgB-xG&enable-funding=venmo&currency=USD";
    script.setAttribute("data-sdk-integration-source", "button-factory");
    script.async = true;
    script.onload = () => {
      initPayPalButton((pretTotal + 10)/5); // Total cost with shipping
    };
    document.body.appendChild(script);

    return () => {
      // Clean up script if necessary
      document.body.removeChild(script);
    };
  }, [pretTotal]);

  function initPayPalButton(price: number) {
    // Initialize PayPal button
    if (window.paypal) {
      window.paypal.Buttons({
        style: {
          shape: "rect",
          color: "gold",
          layout: "vertical",
          label: "paypal",
        },
        createOrder: function (data, actions) {
          return actions.order.create({
            purchase_units: [{ amount: { currency_code: "USD", value: price.toFixed(2) } }],
          });
        },
        onApprove: function (data, actions) {
          return actions.order.capture().then(function (orderData) {
            const element = document.getElementById("paypal-button-container");
            if (element) {
              element.innerHTML = "<h3>Thank you for your payment!</h3>";
            }
            console.log("Capture result", orderData);
          });
        },
        onError: function (err) {
          console.error(err);
        },
      }).render("#paypal-button-container");
    }
  }

  function updatePrices() {
    let total = 0;
    cos.forEach((item) => {
      if (["Ciorba de Strudel", "Ciorba de Burta", "Ciorba de Perisoare", "Ciorba de Legume", 
          "Ciorba de Pui", "Ciorba de Copac", "Ciorba de Rosii", "Ciorba de Fasole", 
          "Ciorba de Miel", "Ciorba de Peste", "Ciorba de Orez", "Ciorba de Vacuta", 
          "Ciorba de Praz", "Ciorba de Varza", "Ciorba de Mazare"].includes(item)) {
        total += 39;
      }
    });
    setPretTotal(total);
  }

  function sterge(index: number) {
    const newCos = cos.filter((_, i) => i !== index);
    setCos(newCos);
    localStorage.setItem("cos", JSON.stringify(newCos));
  }

  return (
    <>
      <Nav />
      
      <div className="container mx-auto pt-48">
        <div className="sm:flex shadow-md my-10">
          <div className="w-full sm:w-3/4 bg-white px-10 py-10">
            <div className="flex justify-between border-b pb-8">
              <h1 className="font-semibold text-2xl">Shopping Cart</h1>
            </div>

            <div className="md:flex items-stretch py-8 md:py-10 lg:py-8 border-t border-gray-50">
              <div className="md:pl-3 md:w-8/12 2xl:w-3/4 flex flex-col justify-center">
                <h2 className="font-semibold text-lg">Your Items</h2>
                <div className="flex flex-col items-start w-full">
                  {cos.length > 0 ? (
                    cos.map((item, index) => (
                      <div key={index} className="flex gap-x-2  items-center w-full mb-4 border border-2 rounded-lg p-4">
                        <img
                          src={`../../ciorbe/${item}.jpg`}
                          alt={item}
                          className="w-32 h-32 object-cover mb-2 rounded-lg"
                        />
                        <p className="text-base font-black leading-none text-gray-800 flex">
                          {item}
                        </p>
                      </div>
                    ))
                  ) : (
                    <p className="text-base font-black leading-none text-gray-800 pt-4">
                      No items found
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div id="summary" className="w-full sm:w-1/4 md:w-1/2 px-8 py-10">
            <h1 className="font-semibold text-2xl border-b pb-8">
              Order Summary
            </h1>
            <div className="flex justify-between mt-10 mb-5">
              <span className="font-semibold text-sm uppercase">Subtotal</span>
              <span className="font-semibold text-sm">{pretTotal} RON</span>
            </div>
            <div>
              <label className="font-medium inline-block mb-3 text-sm uppercase">
                Shipping
              </label>
              <select className="block p-2 text-gray-600 w-full text-sm">
                <option>Standard shipping - 10.00 RON</option>
              </select>
            </div>
            <div className="border-t mt-8">
              <div className="flex font-semibold justify-between py-6 text-sm uppercase">
                <span>Total cost</span>
                <span>{pretTotal + 10} RON</span>
              </div>
              <div id="paypal-button-container" className="mt-4"></div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
