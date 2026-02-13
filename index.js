// ================= PAGE LOAD =================
document.addEventListener("DOMContentLoaded", function () {

    // ================= SUPABASE INIT =================
    const { createClient } = supabase;

    const supabaseClient = createClient(
        "https://yxsujbdklkbzbwpeiame.supabase.co",
        "sb_publishable_cEJ_QiLXD-8072S4sfH6FQ_83JwSoio"
    );

    console.log("✅ Supabase Connected");

    // ================= SHOW FORM =================
    // Global function because HTML onclick uses it
    window.showForm = function () {
        const form = document.getElementById("orderForm");
        form.style.display = "block";
        form.scrollIntoView({ behavior: "smooth" });
    };

    // ================= FORM SUBMIT =================
    const form = document.getElementById("orderForm");

    form.addEventListener("submit", async function (e) {
        e.preventDefault();

        // Get values from form
        const name = document.getElementById("name").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const province = document.getElementById("province").value;
        const location = document.getElementById("location").value.trim();

        // Basic validation
        if (!name || !phone || !province || !location) {
            alert("⚠ Please fill all fields before submitting.");
            return;
        }

        const order = {
            name,
            phone,
            province,
            location,
            created_at: new Date().toISOString() // optional: timestamp
        };

        console.log("📤 Sending order:", order);

        try {
            const { data, error } = await supabaseClient
                .from("orders")
                .insert([order])
                .select();

            if (error) {
                console.error("❌ Insert error:", error);
                alert("Error saving order: " + error.message);
                return;
            }

            console.log("✅ Order Saved:", data);

            alert("🎉 Order submitted successfully! Please wait, the admin will contact you soon on WhatsApp.");

            form.reset();

        } catch (err) {
            console.error("❌ Unexpected error:", err);
            alert("Something went wrong. Please try again later.");
        }
    });

});
