
document.addEventListener("DOMContentLoaded", function () {

    const payButton = document.getElementById("payButton");

    if (!payButton) {
        console.error("Payment button not found!");
        return;
    }

    payButton.addEventListener("click", paymentPaystack);

    function paymentPaystack() {

        if (typeof PaystackPop === "undefined") {
            alert("Payment service failed to load. Check your internet.");
            return;
        }

        const ref = "TICKET_" + Date.now();

        const handler = PaystackPop.setup({

            key: "pk_test_3376410817c12ebedb03dc7577978d60b0677027",

            email: "customer@example.com",

            amount: 1000,

            currency: "KES",

            ref: ref,

            label: "Event Ticket Payment",

            callback: function (response) {
                alert(
                    "Payment submitted! Reference: " +
                    response.reference
                );
            },

            onClose: function () {
                alert("Payment window closed. Try again.");
            }

        });

        handler.openIframe();
    }

});
