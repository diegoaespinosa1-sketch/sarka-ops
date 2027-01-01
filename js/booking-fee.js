// Booking fee for the 20-minute fit call, excluding GST.
// Display only: the amount actually charged is determined by the Stripe price.
const BOOKING_FEE_AUD = 500;
const BOOKING_FEE_DISPLAY = "$" + BOOKING_FEE_AUD.toLocaleString("en-AU") + " + GST";
window.bookingFeeText = function (text) {
    return typeof text === "string" ? text.split("{bookingFee}").join(BOOKING_FEE_DISPLAY) : text;
};
(function () {
    // Apply the shared display price to marked static copy.
    function apply() {
        document.querySelectorAll("[data-booking-fee]").forEach(el => {
            el.textContent = BOOKING_FEE_DISPLAY;
        });
    }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", apply);
    else apply();
})();
