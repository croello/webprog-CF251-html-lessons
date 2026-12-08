
    const images = [
        "1.jfif",
        "2.jfif"
        
    ];

    let currentIndex = 0;

    function changeSlide(step) {
        currentIndex += step;

        if (currentIndex >= images.length) {
            currentIndex = 0;
        } else if (currentIndex < 0) {
            currentIndex = images.length - 1; 
        }

        document.getElementById("slider-img").src = images[currentIndex];
    }

/*Contact form */
    const feedbackForm = document.getElementById("feedback-form");
    const submitBtn = document.getElementById("submit-btn");
    const formStatus = document.getElementById("form-status");

    feedbackForm.addEventListener("submit", async function (e) {
        e.preventDefault(); 

        submitBtn.disabled = true;
        submitBtn.textContent = "Sending...";
        formStatus.textContent = "";

        const formData = {
            name: document.getElementById("name").value,
            email: document.getElementById("email").value,
            section: document.getElementById("section").value,
            comment: document.getElementById("comment").value,
            _subject: "New Portfolio Feedback!",
            _captcha: "false"
        };

        try {
            // Replace 'your-email@gmail.com' with your actual Gmail address
            const response = await fetch("https://formsubmit.co/ajax/andreicarlos2006@gmail.com", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify(formData)
            });

            if (response.ok) {
                formStatus.style.color = "#4ade80";
                formStatus.textContent = "Message sent! Thank you for your feedback.";
                feedbackForm.reset();
            } else {
                throw new Error("Failed to send");
            }
        } catch (error) {
            formStatus.style.color = "#ff2e2e";
            formStatus.textContent = "Something went wrong. Please try again.";
        } finally {
            submitBtn.disabled = false;
            submitBtn.textContent = "Submit";
        }
    });

/*animation for scroll*/ 
    const revealElements = document.querySelectorAll(".reveal, .reveal-left, .reveal-right");

    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
            } else {
                // Remove this 'else' block if you only want the animation to play once
                entry.target.classList.remove("active");
            }
        });
    }, {
        threshold: 0.15 // triggers when 15% of the element is visible
    });

    revealElements.forEach((el) => scrollObserver.observe(el));
