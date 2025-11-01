// ✅ Login Form Validation
document.addEventListener("DOMContentLoaded", function () {
    const loginForm = document.getElementById("loginForm");
    if (loginForm) {
        loginForm.addEventListener("submit", function (event) {
            event.preventDefault();
            const email = document.getElementById("loginEmail").value;
            const password = document.getElementById("loginPassword").value;

            if (email && password) {
                alert("✅ Login Successful! Welcome back to TechZone Electronics.");
                loginForm.reset();
            } else {
                alert("⚠️ Please fill in all fields.");
            }
        });
    }

    // ✅ Sign Up Form Validation
    const signupForm = document.getElementById("signupForm");
    if (signupForm) {
        signupForm.addEventListener("submit", function (event) {
            event.preventDefault();
            const name = document.getElementById("signupName").value;
            const email = document.getElementById("signupEmail").value;
            const password = document.getElementById("signupPassword").value;
            const confirm = document.getElementById("confirmPassword").value;

            if (!name || !email || !password || !confirm) {
                alert("⚠️ Please fill in all fields.");
                return;
            }

            if (password !== confirm) {
                alert("❌ Passwords do not match. Try again.");
                return;
            }

            alert("🎉 Account Created Successfully! You can now log in.");
            signupForm.reset();
        });
    }
});
