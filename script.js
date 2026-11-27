
document.addEventListener("DOMContentLoaded", () => {

    // =========================
    // TYPING TEXT ANIMATION
    // =========================

    const typingText = document.querySelector(".typing-text");

    const words = [
        "Frontend Developer",
        "Web Designer",
        "JavaScript Developer"
    ];

    if (typingText) {

        let wordIndex = 0;
        let charIndex = 0;
        let deleting = false;

        function typeEffect() {

            const currentWord = words[wordIndex];

            if (deleting) {
                charIndex--;
            } else {
                charIndex++;
            }

            typingText.textContent = currentWord.substring(0, charIndex);

            let speed = deleting ? 50 : 100;

            if (!deleting && charIndex === currentWord.length) {
                deleting = true;
                speed = 1500;
            }

            else if (deleting && charIndex === 0) {
                deleting = false;
                wordIndex = (wordIndex + 1) % words.length;
                speed = 500;
            }

            setTimeout(typeEffect, speed);
        }

        typeEffect();
    }


    // =========================
    // CONTACT FORM SUBMISSION
    // =========================

    const contactForm = document.getElementById("contact-form");
    const formStatus = document.getElementById("form-status");

    if (contactForm) {
        const submitBtn = contactForm.querySelector(".submit-btn");

        contactForm.addEventListener("submit", async (e) => {
            e.preventDefault();

            const name = contactForm.querySelector("#name")?.value.trim() || "";
            const email = contactForm.querySelector("#email")?.value.trim() || "";
            const subject = contactForm.querySelector("#subject")?.value.trim() || "";
            const message = contactForm.querySelector("#message")?.value.trim() || "";

            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.textContent = "Sending...";
            }

            if (formStatus) {
                formStatus.textContent = "Sending your message...";
                formStatus.style.color = "var(--sub-color)";
            }

            try {
                const response = await fetch("https://formsubmit.co/ajax/meermdsaif@gmail.com", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "Accept": "application/json"
                    },
                    body: JSON.stringify({
                        name,
                        email,
                        _replyto: email,
                        _subject: subject ? `Portfolio Contact: ${subject}` : "New Portfolio Message",
                        subject,
                        message,
                        _template: "table"
                    })
                });

                const result = await response.json().catch(() => ({}));

                if (response.ok && (result.success === "true" || result.success === true)) {
                    if (formStatus) {
                        formStatus.textContent = "Message sent successfully! Thank you for reaching out.";
                        formStatus.style.color = "#4ade80";
                    }
                    contactForm.reset();
                } else if (result.message && result.message.toLowerCase().includes("activation")) {
                    if (formStatus) {
                        formStatus.textContent = "Activation email sent to meermdsaif@gmail.com! Please check your inbox (or Spam) and click 'Activate Form' once.";
                        formStatus.style.color = "#facc15";
                    }
                } else {
                    throw new Error(result.message || "Failed to send message");
                }
            } catch (err) {
                if (formStatus) {
                    formStatus.textContent = err?.message && err.message !== "Failed to fetch"
                        ? err.message
                        : "Failed to send message. Please email meermdsaif@gmail.com directly.";
                    formStatus.style.color = "#f87171";
                }
            } finally {
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.textContent = "Send Message ↗";
                }
            }
        });
    }

});

