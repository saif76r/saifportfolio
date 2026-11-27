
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
        const originalBtnText = submitBtn ? submitBtn.textContent.trim() : "Send Message";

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

            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 10000);

            try {
                const formData = new FormData();
                formData.append("access_key", "570748ca-8496-4104-887f-59bdcd1c9630");
                formData.append("from_name", "Portfolio Contact Form");
                formData.append("name", name);
                formData.append("email", email);
                formData.append("replyto", email);
                formData.append("subject", subject ? `Portfolio Contact: ${subject}` : "New Portfolio Message");
                formData.append("message", message);

                const response = await fetch("https://api.web3forms.com/submit", {
                    method: "POST",
                    headers: {
                        "Accept": "application/json"
                    },
                    body: formData,
                    signal: controller.signal
                });

                const result = await response.json().catch(() => ({}));

                if (response.ok && result.success) {
                    if (formStatus) {
                        formStatus.textContent = "Message sent successfully! Thank you for reaching out.";
                        formStatus.style.color = "#4ade80";
                    }
                    contactForm.reset();
                } else {
                    throw new Error(result.message || "Service temporarily busy");
                }
            } catch (err) {
                if (formStatus) {
                    const isTimeout = err?.name === "AbortError";
                    formStatus.textContent = isTimeout
                        ? "Server took too long to respond. You can email directly at "
                        : "Could not send right now. You can email directly at ";
                    formStatus.style.color = "#f87171";

                    const mailLink = document.createElement("a");
                    const mailSubject = encodeURIComponent(subject || "Portfolio Inquiry");
                    const mailBody = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
                    mailLink.href = `mailto:meermdsaif@gmail.com?subject=${mailSubject}&body=${mailBody}`;
                    mailLink.textContent = "meermdsaif@gmail.com";
                    mailLink.style.color = "var(--sub-color)";
                    mailLink.style.textDecoration = "underline";
                    formStatus.appendChild(mailLink);
                }
            } finally {
                clearTimeout(timeoutId);
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.textContent = originalBtnText;
                }
            }
        });
    }

});

