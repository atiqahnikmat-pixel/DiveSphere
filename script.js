
// =========================
// DIVE SEARCH FUNCTION
// =========================

const searchForm = document.getElementById("diveSearchForm");

const travelDate = document.getElementById("travelDate");

if (travelDate) {

    // Prevent selection of past dates

    const today = new Date();

    const year = today.getFullYear();

    const month = String(
        today.getMonth() + 1
    ).padStart(2, "0");

    const day = String(
        today.getDate()
    ).padStart(2, "0");

    travelDate.min = `${year}-${month}-${day}`;

}

if (searchForm) {

    searchForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const destination =
            document.getElementById("destination").value;

        const experience =
            document.getElementById("experience").value;

        const date =
            document.getElementById("travelDate").value;

        if (!destination || !experience || !date) {

            alert("Please complete all search details.");

            return;

        }

        const searchParams = new URLSearchParams({

            destination: destination,

            experience: experience,

            date: date

        });

        window.location.href =
            "explore.html?" + searchParams.toString();

    });

}


// =========================
// PACKAGE CATEGORY FILTER
// =========================

const packageTabs =
    document.querySelectorAll(".package-tab");

const packageItems =
    document.querySelectorAll(".package-item");

packageTabs.forEach(function(tab) {

    tab.addEventListener("click", function() {

        // Remove previous active tab

        packageTabs.forEach(function(item) {

            item.classList.remove("active");

        });

        // Set selected tab as active

        tab.classList.add("active");

        const selectedCategory =
            tab.dataset.filter;

        // Filter packages

        packageItems.forEach(function(card) {

            const categories =
                card.dataset.category.split(" ");

            if (
                selectedCategory === "all" ||
                categories.includes(selectedCategory)
            ) {

                card.classList.remove("d-none");

            } else {

                card.classList.add("d-none");

            }

        });

    });

});


// =========================
// FAVOURITE BUTTON
// =========================

const favouriteButtons =
    document.querySelectorAll(".favourite-btn");

favouriteButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const heartIcon =
            button.querySelector("i");

        button.classList.toggle("selected");

        const isFavourite =
            button.classList.contains("selected");

        heartIcon.classList.toggle(
            "bi-heart", !isFavourite
        );

        heartIcon.classList.toggle(
            "bi-heart-fill", isFavourite
        );

        button.setAttribute(
            "aria-pressed", String(isFavourite)
        );

    });

});


// =========================
// PACKAGE BOOKING BUTTON
// =========================

const bookingButtons =
    document.querySelectorAll(".package-book");

bookingButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const selectedPackage =
            button.closest(".dive-card")
                  .querySelector("h3")
                  .textContent.trim();

        window.location.href =
            "activities.html?package=" +
            encodeURIComponent(selectedPackage);

    });

});


// =========================
// HAPPY DIVERS SLIDER
// =========================

const testimonialContainer =
    document.getElementById("testimonialContainer");

const testimonialDots =
    document.querySelectorAll(".testimonial-dot");

const prevTestimonial =
    document.getElementById("prevTestimonial");

const nextTestimonial =
    document.getElementById("nextTestimonial");

if (
    testimonialContainer &&
    prevTestimonial &&
    nextTestimonial &&
    testimonialDots.length
) {

    const originalReviews = Array.from(
        testimonialContainer.children
    );

    let currentSlide = 0;

    function showTestimonial(slideIndex) {

        currentSlide =
            (slideIndex + testimonialDots.length) %
            testimonialDots.length;

        // Update active indicator

        testimonialDots.forEach(function(dot, index) {

            dot.classList.toggle(
                "active",
                index === currentSlide
            );

            dot.setAttribute(
                "aria-pressed",
                String(index === currentSlide)
            );

        });

        // Rearrange testimonial cards

        const startIndex =
            currentSlide % originalReviews.length;

        for (let i = 0; i < originalReviews.length; i++) {

            const index =
                (startIndex + i) %
                originalReviews.length;

            testimonialContainer.appendChild(
                originalReviews[index]
            );

        }

    }

    // Next Button

    nextTestimonial.addEventListener("click", function() {

        showTestimonial(currentSlide + 1);

    });

    // Previous Button

    prevTestimonial.addEventListener("click", function() {

        showTestimonial(currentSlide - 1);

    });

    // Slider Indicators

    testimonialDots.forEach(function(dot) {

        dot.addEventListener("click", function() {

            showTestimonial(
                Number(dot.dataset.slide)
            );

        });

    });

    showTestimonial(0);

}


// =========================
// EXPLORE FILTER BUTTONS
// =========================

const exploreFilterButtons =
    document.querySelectorAll(".explore-filter");

let selectedExploreFilter = "all";

exploreFilterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        // Remove previous active filter

        exploreFilterButtons.forEach(function(item) {

            item.classList.remove("active");

            item.setAttribute(
                "aria-pressed", "false"
            );

        });

        // Activate selected filter

        button.classList.add("active");

        button.setAttribute(
            "aria-pressed", "true"
        );

        // Get selected filter

        selectedExploreFilter =
            button.dataset.filter;

        // Display selected filter in console

        console.log(
            "Selected filter:",
            selectedExploreFilter
        );

    });

});


// =========================
// GOOGLE DIVE MAP
// =========================

const googleDiveMap =
    document.getElementById("googleDiveMap");

const mapDestinationCards =
    document.querySelectorAll(".map-destination-card");

// Update Google Maps Location

function updateDiveMap(location, zoom = 12) {

    if (!googleDiveMap) return;

    googleDiveMap.src =
        "https://maps.google.com/maps?q=" +
        encodeURIComponent(location) +
        "&t=k&z=" + zoom +
        "&output=embed";

}

// Destination Card Click

mapDestinationCards.forEach(function(card) {

    card.addEventListener("click", function() {

        const location = card.dataset.location;

        mapDestinationCards.forEach(function(item) {

            item.classList.remove("selected");

        });

        card.classList.add("selected");

        updateDiveMap(location);

    });

});


// =========================
// INTERACTIVE DIVE SITE QUIZ
// =========================

const quizCertification =
    document.getElementById("quizCertification");

const quizMonth =
    document.getElementById("quizMonth");

const quizMarineLife =
    document.getElementById("quizMarineLife");

const quizResultName =
    document.getElementById("quizResultName");

const quizResultImage =
    document.getElementById("quizResultImage");

const quizResultDescription =
    document.getElementById("quizResultDescription");

const quizViewMap =
    document.getElementById("quizViewMap");


// =========================
// ISLAND INFORMATION
// =========================

const quizIslands = {

    tioman: {

        name: "Tioman Island",

        image: "images/map-tioman.png",

        location: "Tioman Island, Pahang, Malaysia",

        description:
            "Explore beautiful coral gardens and colourful tropical fish. Ask your dive operator about suitable beginner and Open Water programmes."

    },

    redang: {

        name: "Redang Island",

        image: "images/map-redang.png",

        location: "Redang Island, Terengganu, Malaysia",

        description:
            "Discover colourful coral reefs and diverse tropical marine life in Redang’s surrounding waters."

    },

    sipadan: {

        name: "Sipadan Island",

        image: "images/map-sipadan.png",

        location: "Sipadan Island, Sabah, Malaysia",

        description:
            "Explore dramatic underwater walls, sea turtles and rich marine biodiversity with an authorised dive operator."

    }

};


// Default Island

let matchedIsland = quizIslands.tioman;


// =========================
// FIND BEST ISLAND MATCH
// =========================

function findQuizMatch() {

    const certification =
        quizCertification.value;

    const month =
        Number(quizMonth.value);

    const marineLife =
        quizMarineLife.value;


    // Wait Until All Questions Are Answered

    if (!certification || !month || !marineLife) {

        return;

    }


    // Identify Experience Level

    const isAdvanced =
        certification === "advanced" ||
        certification === "rescue";


    // East Coast Monsoon Period

    const isMonsoon =
        month === 11 ||
        month === 12 ||
        month === 1 ||
        month === 2;


    // Island Recommendation Rules

    if (isMonsoon && !isAdvanced) {

        quizResultName.textContent =
            "Check Seasonal Availability";

        quizResultDescription.textContent =
            "Please contact a dive operator for suitable destinations during your selected month.";

        quizViewMap.disabled = true;

        return;

    } else if (isMonsoon && isAdvanced) {

        matchedIsland = quizIslands.sipadan;

    } else if (
        isAdvanced &&
        (
            marineLife === "shark" ||
            marineLife === "turtle" ||
            marineLife === "manta"
        )
    ) {

        matchedIsland = quizIslands.sipadan;

    } else if (
        marineLife === "coral" ||
        marineLife === "turtle"
    ) {

        matchedIsland = quizIslands.redang;

    } else {

        matchedIsland = quizIslands.tioman;

    }


    // Update Result Card

    quizResultName.textContent =
        matchedIsland.name;

    quizResultImage.src =
        matchedIsland.image;

    quizResultImage.alt =
        matchedIsland.name;

    quizResultDescription.textContent =
        matchedIsland.description;

    quizViewMap.disabled = false;

}


// =========================
// QUIZ CHANGE EVENTS
// =========================

if (
    quizCertification &&
    quizMonth &&
    quizMarineLife &&
    quizViewMap &&
    quizResultName &&
    quizResultImage &&
    quizResultDescription
) {

    quizCertification.addEventListener(
        "change", findQuizMatch
    );

    quizMonth.addEventListener(
        "change", findQuizMatch
    );

    quizMarineLife.addEventListener(
        "change", findQuizMatch
    );


    // =========================
    // VIEW SITE ON MAP
    // =========================

    quizViewMap.addEventListener("click", function() {

        if (typeof updateDiveMap === "function") {

            updateDiveMap(
                matchedIsland.location,
                12
            );

            const mapSection =
                document.querySelector(".dive-map-section");

            if (mapSection) {

                mapSection.scrollIntoView({

                    behavior: "smooth",

                    block: "start"

                });

            }

        } else {

            window.open(

                "https://www.google.com/maps/search/?api=1&query=" +
                encodeURIComponent(matchedIsland.location),

                "_blank",

                "noopener,noreferrer"

            );

        }

    });

}


// =========================
// DIVER PACKING CHECKLIST
// =========================

const packingCheckboxes =
    document.querySelectorAll(
        ".packing-checklist input[type='checkbox']"
    );

const resetChecklistButton =
    document.getElementById("resetChecklist");

const printChecklistButton =
    document.getElementById("printChecklist");


// =========================
// SAVE AND RESTORE CHECKLIST
// =========================

packingCheckboxes.forEach(function(checkbox) {

    const storageKey =
        "divesphere-checklist-" + checkbox.id;


    // Restore Saved Checkbox

    checkbox.checked =
        localStorage.getItem(storageKey) === "true";


    // Save Checkbox When Selected

    checkbox.addEventListener("change", function() {

        localStorage.setItem(

            storageKey,

            String(checkbox.checked)

        );

    });

});


// =========================
// RESET CHECKLIST
// =========================

if (resetChecklistButton) {

    resetChecklistButton.addEventListener(
        "click",
        function() {

            packingCheckboxes.forEach(function(checkbox) {

                checkbox.checked = false;

                localStorage.removeItem(
                    "divesphere-checklist-" + checkbox.id
                );

            });

        }
    );

}


// =========================
// PRINT / DOWNLOAD CHECKLIST
// =========================

if (printChecklistButton) {

    printChecklistButton.addEventListener(
        "click",
        function() {

            document.body.classList.add(
                "printing-checklist"
            );

            window.print();

        }
    );

    window.addEventListener("afterprint", function() {

        document.body.classList.remove(
            "printing-checklist"
        );

    });

}


// =========================
// RENT OR BUY SCUBA GEAR
// =========================

const gearModalElement =
    document.getElementById("gearOrderModal");

if (gearModalElement) {

    const gearModal =
        new bootstrap.Modal(gearModalElement);

    const gearOrderForm =
        document.getElementById("gearOrderForm");

    const gearModalTitle =
        document.getElementById("gearModalTitle");

    const gearOrderName =
        document.getElementById("gearOrderName");

    const gearOrderPrice =
        document.getElementById("gearOrderPrice");

    const gearQuantity =
        document.getElementById("gearQuantity");

    const gearRentalDays =
        document.getElementById("gearRentalDays");

    const gearRentalDuration =
        document.getElementById("gearRentalDuration");

    const gearTotalAmount =
        document.getElementById("gearTotalAmount");


    let gearOrderType = "rent";

    let gearSelectedPrice = 0;


    // =========================
    // CALCULATE TOTAL PRICE
    // =========================

    function calculateGearTotal() {

        const quantity =
            Number(gearQuantity.value) || 0;

        const days =
            Number(gearRentalDays.value) || 0;

        let total = 0;

        if (gearOrderType === "rent") {

            total =
                gearSelectedPrice * quantity * days;

        } else {

            total =
                gearSelectedPrice * quantity;

        }

        gearTotalAmount.textContent =
            "RM " + total.toFixed(2);

    }


    // =========================
    // OPEN ORDER MODAL
    // =========================

    function openGearOrder(card, type) {

        gearOrderForm.reset();

        gearOrderType = type;

        gearOrderName.textContent =
            card.dataset.name;

        gearQuantity.value = 1;

        gearRentalDays.value = 1;


        if (type === "rent") {

            gearModalTitle.textContent =
                "Rent Scuba Gear";

            gearSelectedPrice =
                Number(card.dataset.rent);

            gearOrderPrice.textContent =
                "RM " + gearSelectedPrice + " / day";

            gearRentalDuration.style.display =
                "block";

            gearRentalDays.disabled = false;

        } else {

            gearModalTitle.textContent =
                "Buy Scuba Gear";

            gearSelectedPrice =
                Number(card.dataset.buy);

            gearOrderPrice.textContent =
                "RM " + gearSelectedPrice;

            gearRentalDuration.style.display =
                "none";

            gearRentalDays.disabled = true;

        }

        calculateGearTotal();

        gearModal.show();

    }


    // =========================
    // RENT NOW BUTTONS
    // =========================

    document.querySelectorAll(".gear-rent-btn")
        .forEach(function(button) {

            button.addEventListener(
                "click",
                function() {

                    const card =
                        button.closest(".gear-card");

                    openGearOrder(card, "rent");

                }
            );

        });


    // =========================
    // BUY NOW BUTTONS
    // =========================

    document.querySelectorAll(".gear-buy-btn")
        .forEach(function(button) {

            button.addEventListener(
                "click",
                function() {

                    const card =
                        button.closest(".gear-card");

                    openGearOrder(card, "buy");

                }
            );

        });


    // =========================
    // UPDATE TOTAL AUTOMATICALLY
    // =========================

    gearQuantity.addEventListener(

        "input",

        calculateGearTotal

    );

    gearRentalDays.addEventListener(

        "input",

        calculateGearTotal

    );


    // =========================
    // CONFIRM DEMO ORDER
    // =========================

    gearOrderForm.addEventListener(
        "submit",
        function(event) {

            event.preventDefault();

            calculateGearTotal();

            alert(

                "Demo order completed!\n\n" +

                "Product: " +
                gearOrderName.textContent + "\n" +

                "Order Type: " +
                gearOrderType.toUpperCase() + "\n" +

                "Total: " +
                gearTotalAmount.textContent + "\n\n" +

                "No payment has been collected."

            );

            gearModal.hide();

            gearOrderForm.reset();

        }
    );

}


// =========================
// CONTACT GEAR SPECIALIST
// =========================

const specialistForm =
    document.getElementById("specialistForm");

const specialistModalElement =
    document.getElementById("specialistModal");

if (specialistForm && specialistModalElement) {

    specialistForm.addEventListener(
        "submit",
        function(event) {

            event.preventDefault();

            const customerName =
                document.getElementById(
                    "specialistName"
                ).value;

            const equipment =
                document.getElementById(
                    "specialistEquipment"
                ).value;

            alert(

                "Thank you, " + customerName + "!\n\n" +

                "Equipment: " + equipment + "\n\n" +

                "Your demo enquiry has been completed.\n" +

                "No actual message has been sent."

            );

            const specialistModal =
                bootstrap.Modal.getOrCreateInstance(
                    specialistModalElement
                );

            specialistModal.hide();

            specialistForm.reset();

        }
    );

}


// =========================
// DIVING COURSE INFORMATION
// =========================

const divingCourseData = {

    beginner: {

        name: "Beginner Diving Course",

        category: "Beginner",

        image: "image/course-beginner.png",

        description:
            "An introductory course for individuals who are new to scuba diving and want to experience the underwater world under professional supervision.",

        skills: [

            "Introduction to scuba equipment",

            "Basic underwater communication",

            "Basic diving safety",

            "Building underwater confidence"

        ]

    },

    openwater: {

        name: "Open Water Diver",

        category: "Certification",

        image: "image/course-openwater.png",

        description:
            "Learn essential diving knowledge and practical skills towards obtaining a PADI Open Water Diver certification.",

        skills: [

            "Scuba equipment preparation",

            "Buoyancy control",

            "Dive planning",

            "Underwater safety procedures"

        ]

    },

    advanced: {

        name: "Advanced Diving Course",

        category: "Intermediate",

        image: "image/course-advanced.png",

        description:
            "Develop your existing diving skills through additional supervised training and underwater experiences.",

        skills: [

            "Underwater navigation",

            "Advanced buoyancy skills",

            "Deep diving concepts",

            "Advanced dive planning"

        ]

    },

    rescue: {

        name: "Rescue Diver Course",

        category: "Specialty",

        image: "image/course-rescue.png",

        description:
            "Develop awareness and practical skills to prevent and respond to diving emergencies through professional training.",

        skills: [

            "Recognising diver stress",

            "Emergency awareness",

            "Self-rescue skills",

            "Assisting other divers"

        ]

    }

};


// =========================
// LEARN MORE BUTTONS
// =========================

const courseModalElement =
    document.getElementById("courseModal");

if (courseModalElement) {

    const courseModal =
        new bootstrap.Modal(courseModalElement);

    const courseLearnButtons =
        document.querySelectorAll(".course-learn-btn");

    courseLearnButtons.forEach(function(button) {

        button.addEventListener("click", function() {

            const selectedCourse =
                button.dataset.course;

            const course =
                divingCourseData[selectedCourse];

            if (!course) {

                return;

            }


            // Update Course Title

            document.getElementById(
                "courseModalTitle"
            ).textContent = course.name;


            // Update Course Image

            const modalImage =
                document.getElementById(
                    "courseModalImage"
                );

            modalImage.src = course.image;

            modalImage.alt = course.name;


            // Update Category

            document.getElementById(
                "courseModalCategory"
            ).textContent = course.category;


            // Update Description

            document.getElementById(
                "courseModalDescription"
            ).textContent = course.description;


            // Update Course Skills

            const skillsList =
                document.getElementById(
                    "courseModalSkills"
                );

            skillsList.innerHTML = "";

            course.skills.forEach(function(skill) {

                const listItem =
                    document.createElement("li");

                listItem.textContent = skill;

                skillsList.appendChild(listItem);

            });


            // Show Modal

            courseModal.show();

        });

    });

}


// =========================
// CLASS REGISTRATION FORM
// =========================

const classRegistrationForm =
    document.getElementById("classRegistrationForm");

if (classRegistrationForm) {

    classRegistrationForm.addEventListener(
        "submit",
        function(event) {

            event.preventDefault();

            const fullName =
                document.getElementById(
                    "classFullName"
                ).value.trim();

            const email =
                document.getElementById(
                    "classEmail"
                ).value.trim();

            const course =
                document.getElementById(
                    "classCourse"
                ).value;

            const status =
                document.getElementById(
                    "classRegistrationStatus"
                );


            // Validate Registration Form

            if (!fullName || !email || !course) {

                alert(
                    "Please complete all required fields."
                );

                return;

            }


            // Registration Confirmation

            alert(

                "Demo Registration Completed!\n\n" +

                "Full Name: " + fullName + "\n" +

                "Email Address: " + email + "\n" +

                "Selected Course: " + course + "\n\n" +

                "Thank you for your interest in DiveSphere!"

            );


            // Display Status Message

            status.textContent =
                "Demo registration completed. " +
                "No actual registration has been submitted.";

            status.hidden = false;


            // Reset Registration Form

            classRegistrationForm.reset();

        }
    );

}


// =========================
// ACTIVITY CATEGORY TABS
// =========================

const activityTabs =
    document.querySelectorAll(".activity-tab");

const activityPackageCards =
    document.querySelectorAll(".activity-package-card");

const activityPackageTitle =
    document.getElementById("activityPackageTitle");

const activityCourseMessage =
    document.getElementById("activityCourseMessage");


activityTabs.forEach(function(tab) {

    tab.addEventListener("click", function() {

        // Remove Previous Active Tab

        activityTabs.forEach(function(item) {

            item.classList.remove("active");

            item.setAttribute(
                "aria-pressed", "false"
            );

        });


        // Activate Selected Tab

        tab.classList.add("active");

        tab.setAttribute(
            "aria-pressed", "true"
        );


        const category =
            tab.dataset.activity;


        // Filter Package Cards

        activityPackageCards.forEach(function(card) {

            const categories =
                card.dataset.category.split(" ");

            card.classList.toggle(

                "d-none",

                !categories.includes(category)

            );

        });


        // Update Section Title

        const titles = {

            fun: "Popular Dive packages",

            packages: "Explore Our Dive Packages",

            courses: "PADI Diving Courses",

            snorkelling: "Snorkelling Experiences"

        };

        activityPackageTitle.textContent =
            titles[category];


        // Show PADI Courses Message

        activityCourseMessage.hidden =
            category !== "courses";

    });

});


// =========================
// FAVOURITE BUTTON
// =========================

document.querySelectorAll(".activity-favourite")
    .forEach(function(button) {

        button.addEventListener("click", function() {

            const isFavourite =
                button.classList.toggle("active");

            const icon =
                button.querySelector("i");

            icon.classList.toggle(
                "bi-heart", !isFavourite
            );

            icon.classList.toggle(
                "bi-heart-fill", isFavourite
            );

            button.setAttribute(

                "aria-pressed",

                String(isFavourite)

            );

        });

    });


// =========================
// ACTIVITY BOOKING MODAL
// =========================

const activityModalElement =
    document.getElementById("activityBookingModal");

if (activityModalElement) {

    const activityBookingModal =
        new bootstrap.Modal(activityModalElement);

    const activityBookingForm =
        document.getElementById("activityBookingForm");

    const activityBookingName =
        document.getElementById("activityBookingName");

    const activityBookingPrice =
        document.getElementById("activityBookingPrice");

    const activityParticipants =
        document.getElementById("activityParticipants");

    const activityTotal =
        document.getElementById("activityTotal");

    const activityTravelDate =
        document.getElementById("activityTravelDate");


    let selectedActivityPrice = 0;


    // =========================
    // CALCULATE TOTAL
    // =========================

    function calculateActivityTotal() {

        const participants =
            Number(activityParticipants.value) || 0;

        const total =
            selectedActivityPrice * participants;

        activityTotal.textContent =
            "RM " + total.toFixed(2);

    }


    // =========================
    // BOOK NOW BUTTON
    // =========================

    document.querySelectorAll(
        ".activity-package-card .activity-book-btn"
    ).forEach(function(button) {

        button.addEventListener("click", function() {

            const card =
                button.closest(".activity-package-card");

            const packageName =
                card.querySelector("h3").textContent.trim();

            const packagePrice =
                card.querySelector(".activity-price")
                    .textContent;


            selectedActivityPrice =
                Number(
                    packagePrice.match(/\d+/)[0]
                );


            // Reset Form

            activityBookingForm.reset();

            activityParticipants.value = 1;


            // Prevent Past Travel Dates

            const today = new Date();

            const localDate =
                today.getFullYear() + "-" +
                String(today.getMonth() + 1).padStart(2, "0") + "-" +
                String(today.getDate()).padStart(2, "0");

            activityTravelDate.min = localDate;


            // Update Modal Information

            activityBookingName.textContent =
                packageName;

            activityBookingPrice.textContent =
                "RM " + selectedActivityPrice +
                " / person";


            calculateActivityTotal();

            activityBookingModal.show();

        });

    });


    // Update Total When Quantity Changes

    activityParticipants.addEventListener(

        "input",

        calculateActivityTotal

    );


    // =========================
    // CONFIRM BOOKING
    // =========================

    activityBookingForm.addEventListener(
        "submit",
        function(event) {

            event.preventDefault();

            calculateActivityTotal();

            alert(

                "Demo Booking Completed!\n\n" +

                "Package: " +
                activityBookingName.textContent + "\n" +

                "Travel Date: " +
                activityTravelDate.value + "\n" +

                "Participants: " +
                activityParticipants.value + "\n" +

                "Total: " +
                activityTotal.textContent + "\n\n" +

                "Thank you for choosing DiveSphere!\n" +

                "No actual booking or payment has been made."

            );

            activityBookingModal.hide();

            activityBookingForm.reset();

        }
    );

}


// =========================
// VOLUNTEER PROGRAMME DATA
// =========================

const volunteerProgrammeData = {

    cleanup: {

        name: "Beach Cleanups",

        image: "image/volunteer-cleanup.png",

        schedule: "Monthly Events",

        description:
            "Join our community to help keep Malaysia’s beaches and marine environments clean by collecting plastic and other harmful waste.",

        activities: [

            "Beach waste collection",

            "Marine debris awareness",

            "Waste sorting and recycling",

            "Community cleanup activities"

        ]

    },

    conservation: {

        name: "Marine Conservation",

        image: "image/volunteer-conservation.png",

        schedule: "Ongoing Projects",

        description:
            "Support marine conservation efforts through supervised coral reef restoration and marine biodiversity protection activities.",

        activities: [

            "Coral reef monitoring",

            "Marine biodiversity observation",

            "Supporting coral restoration projects",

            "Marine conservation education"

        ]

    },

    turtle: {

        name: "Sea Turtle Monitoring",

        image: "image/volunteer-turtle.png",

        schedule: "Seasonal Programme (Mar - Oct)",

        description:
            "Support sea turtle conservation programmes and assist trained conservation teams in protecting nesting sites.",

        activities: [

            "Sea turtle observation",

            "Nesting site monitoring",

            "Beach habitat protection",

            "Sea turtle conservation awareness"

        ]

    },

    reef: {

        name: "Reef Awareness",

        image: "image/volunteer-reef.png",

        schedule: "Year - Round",

        description:
            "Participate in educational activities that promote responsible diving and awareness of coral reef conservation.",

        activities: [

            "Marine education activities",

            "Reef conservation awareness",

            "Community outreach programmes",

            "Responsible diving awareness"

        ]

    }

};


// =========================
// LEARN MORE BUTTONS
// =========================

const programmeModalElement =
    document.getElementById("programmeModal");

if (programmeModalElement) {

    const programmeModal =
        new bootstrap.Modal(programmeModalElement);

    const programmeLearnButtons =
        document.querySelectorAll(".programme-learn-btn");


    programmeLearnButtons.forEach(function(button) {

        button.addEventListener("click", function() {

            // Get Selected Programme

            const selectedProgramme =
                button.dataset.programme;

            const programme =
                volunteerProgrammeData[selectedProgramme];

            if (!programme) return;


            // Update Modal Title

            document.getElementById(
                "programmeModalTitle"
            ).textContent = programme.name;


            // Update Image

            const programmeImage =
                document.getElementById(
                    "programmeModalImage"
                );

            programmeImage.src = programme.image;

            programmeImage.alt = programme.name;


            // Update Category

            document.getElementById(
                "programmeModalCategory"
            ).textContent = programme.name;


            // Update Description

            document.getElementById(
                "programmeModalDescription"
            ).textContent = programme.description;


            // Update Schedule

            document.getElementById(
                "programmeModalSchedule"
            ).textContent = programme.schedule;


            // Update Activities

            const activitiesList =
                document.getElementById(
                    "programmeModalActivities"
                );

            activitiesList.innerHTML = "";

            programme.activities.forEach(function(activity) {

                const listItem =
                    document.createElement("li");

                listItem.textContent = activity;

                activitiesList.appendChild(listItem);

            });


            // Show Modal

            programmeModal.show();

        });

    });

}


// =========================
// VOLUNTEER REGISTRATION FORM
// =========================

const volunteerRegistrationForm =
    document.getElementById("volunteerRegistrationForm");

if (volunteerRegistrationForm) {

    volunteerRegistrationForm.addEventListener(
        "submit",
        function(event) {

            event.preventDefault();


            // Get Full Name

            const fullName =
                document.getElementById(
                    "volunteerFullName"
                ).value.trim();


            // Get Email Address

            const email =
                document.getElementById(
                    "volunteerEmail"
                ).value.trim();


            // Get Selected Programme

            const programme =
                document.getElementById(
                    "volunteerProgramme"
                ).value;


            // Registration Status

            const status =
                document.getElementById(
                    "volunteerRegistrationStatus"
                );


            // Validate Form

            if (!fullName || !email || !programme) {

                alert(
                    "Please complete all required fields."
                );

                return;

            }


            // Registration Confirmation

            alert(

                "Demo Registration Completed!\n\n" +

                "Full Name: " + fullName + "\n" +

                "Email Address: " + email + "\n" +

                "Programme: " + programme + "\n\n" +

                "Thank you for your interest in " +

                "protecting our oceans with DiveSphere!"

            );


            // Display Status Message

            status.textContent =
                "Demo registration completed. " +
                "No actual registration has been submitted.";

            status.hidden = false;


            // Reset Form

            volunteerRegistrationForm.reset();

        }
    );

}


// ======================================
// DIVESPHERE GLOBAL INTERACTIVE EFFECTS
// ALL 7 WEBSITE PAGES
// ======================================

(function () {

    function initDiveSphereEffects() {

        // Prevent duplicate effects

        if (document.body.dataset.dsEffects === "true") {
            return;
        }

        document.body.dataset.dsEffects = "true";


        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        );


        // ======================================
        // 1. TEXT SCATTER EFFECT
        // ======================================

        const headings = document.querySelectorAll("h1");


        headings.forEach(function (heading) {

            if (heading.closest("header, footer, .modal")) {
                return;
            }

            const originalText =
                heading.innerText.trim();

            if (!originalText) return;


            // Preserve original heading accessibility

            heading.setAttribute(
                "aria-label",
                originalText
            );


            // Find existing text nodes

            const walker = document.createTreeWalker(
                heading,
                NodeFilter.SHOW_TEXT
            );

            const textNodes = [];

            while (walker.nextNode()) {

                textNodes.push(walker.currentNode);

            }


            // Split text into individual letters

            textNodes.forEach(function (node) {

                if (!node.textContent.trim()) return;

                const fragment =
                    document.createDocumentFragment();

                const words =
                    node.textContent.split(/(\s+)/);


                words.forEach(function (word) {

                    if (/^\s+$/.test(word)) {

                        fragment.appendChild(
                            document.createTextNode(word)
                        );

                        return;
                    }

                    if (!word) return;


                    const wordSpan =
                        document.createElement("span");

                    wordSpan.className =
                        "ds-effect-word";


                    Array.from(word).forEach(
                        function (character) {

                            const slot =
                                document.createElement("span");

                            slot.className =
                                "ds-letter-slot";


                            const letter =
                                document.createElement("span");

                            letter.className =
                                "ds-effect-letter";

                            letter.textContent = character;

                            letter.setAttribute(
                                "aria-hidden",
                                "true"
                            );

                            slot.appendChild(letter);

                            wordSpan.appendChild(slot);

                        }
                    );


                    fragment.appendChild(wordSpan);

                });


                node.replaceWith(fragment);

            });

        });


        const letters = document.querySelectorAll(
            ".ds-effect-letter"
        );


        // ======================================
        // 2. SELECT EXISTING WEBSITE IMAGES
        // ======================================

        const effectImages = new Set();


        function prepareImage(image) {

            // Exclude logos, icons and modal images

            if (image.closest(
                "header, nav, footer, .modal"
            )) return;


            const imageInfo = (

                image.getAttribute("src") + " " +

                image.getAttribute("alt")

            ).toLowerCase();


            if (/logo|icon|avatar/.test(imageInfo)) {
                return;
            }


            // Exclude small decorative images

            const rect = image.getBoundingClientRect();

            if (rect.width < 100 ||
                rect.height < 70) {

                return;
            }


            image.classList.add("ds-repel-image");

            effectImages.add(image);


            // ======================================
            // 3. FLOATING MARINE LIFE
            // ======================================

            const marineKeywords =

                /turtle|fish|jellyfish|shark|coral|reef|marine|ocean|underwater|penyu|ikan|mabul|sipadan|redang|tioman/;


            if (marineKeywords.test(imageInfo)) {

                image.classList.add(
                    "ds-floating-marine"
                );

                image.style.animationDelay =

                    -(Math.random() * 4) + "s";

            }

        }


        document.querySelectorAll("img").forEach(
            function (image) {

                if (image.complete &&
                    image.naturalWidth > 0) {

                    prepareImage(image);

                }

                image.addEventListener(
                    "load",
                    function () {

                        prepareImage(image);

                    }
                );

            }
        );


        // ======================================
        // MOUSE MOVEMENT
        // ======================================

        let mouseX = 0;

        let mouseY = 0;

        let animationFrame = null;


        function updateMouseEffects() {

            animationFrame = null;

            if (reducedMotion.matches) return;


            // TEXT SCATTER

            letters.forEach(function (letter, index) {

                const rect =
                    letter.parentElement.getBoundingClientRect();


                const centerX =
                    rect.left + rect.width / 2;

                const centerY =
                    rect.top + rect.height / 2;


                let dx = centerX - mouseX;

                let dy = centerY - mouseY;

                let distance = Math.hypot(dx, dy);


                if (distance < 1) {

                    dx = index % 2 ? 1 : -1;

                    dy = -1;

                    distance = Math.hypot(dx, dy);

                }


                const radius = 100;


                const force = Math.max(

                    0,

                    radius - distance

                ) * 0.9;


                const moveX =
                    dx / distance * force;

                const moveY =
                    dy / distance * force;


                const rotation =

                    force * (index % 2 ? 0.4 : -0.4);


                letter.style.transform =

                    `translate(${moveX}px, ${moveY}px)
                     rotate(${rotation}deg)`;


                letter.style.opacity =

                    Math.max(0.4, 1 - force / 150);

            });


            // MOUSE REPULSION FOR IMAGES

            effectImages.forEach(function (image) {

                const rect =
                    image.getBoundingClientRect();


                // Skip images outside screen

                if (rect.bottom < 0 ||
                    rect.top > window.innerHeight) {

                    return;

                }


                const translation =
                    getComputedStyle(image).translate
                    .split(/\s+/);

                const offsetX =
                    parseFloat(translation[0]) || 0;

                const offsetY =
                    parseFloat(translation[1]) || 0;


                const centerX =
                    rect.left + rect.width / 2 - offsetX;

                const centerY =
                    rect.top + rect.height / 2 - offsetY;


                let dx = centerX - mouseX;

                let dy = centerY - mouseY;

                let distance = Math.hypot(dx, dy);


                if (distance < 1) {

                    dx = 1;

                    dy = -1;

                    distance = Math.hypot(dx, dy);

                }


                const radius = Math.max(

                    150,

                    Math.min(250, rect.width / 2)

                );


                const force = Math.min(

                    14,

                    Math.max(0, radius - distance) * 0.12

                );


                const moveX =
                    dx / distance * force;

                const moveY =
                    dy / distance * force;


                image.style.setProperty(
                    "--ds-x",
                    moveX + "px"
                );

                image.style.setProperty(
                    "--ds-y",
                    moveY + "px"
                );

            });

        }


        // ======================================
        // 4. OCEAN BUBBLE CURSOR EFFECT
        // ======================================

        let lastBubbleTime = 0;


        function createOceanBubble(event) {

            const now = performance.now();


            // Control bubble frequency

            if (now - lastBubbleTime < 40) {

                return;

            }

            lastBubbleTime = now;


            // Create bubble

            const bubble =
                document.createElement("span");

            bubble.className =
                "ds-cursor-bubble";


            const size =
                Math.random() * 18 + 5;


            bubble.style.width = size + "px";

            bubble.style.height = size + "px";

            bubble.style.left = event.clientX + "px";

            bubble.style.top = event.clientY + "px";


            bubble.setAttribute(
                "aria-hidden",
                "true"
            );


            document.body.appendChild(bubble);


            // Remove bubble after animation

            setTimeout(function () {

                bubble.remove();

            }, 1300);

        }


        // ======================================
        // GLOBAL MOUSE EVENT
        // ======================================

        document.addEventListener(

            "pointermove",

            function (event) {

                if (reducedMotion.matches ||
                    event.pointerType !== "mouse") {

                    return;

                }


                mouseX = event.clientX;

                mouseY = event.clientY;


                if (animationFrame === null) {

                    animationFrame =
                        requestAnimationFrame(
                            updateMouseEffects
                        );

                }


                createOceanBubble(event);

            },

            { passive: true }

        );


        // ======================================
        // RESET ALL EFFECTS
        // ======================================

        function resetDiveSphereEffects() {

            if (animationFrame !== null) {

                cancelAnimationFrame(animationFrame);

                animationFrame = null;

            }


            letters.forEach(function (letter) {

                letter.style.transform = "none";

                letter.style.opacity = "1";

            });


            effectImages.forEach(function (image) {

                image.style.setProperty(
                    "--ds-x",
                    "0px"
                );

                image.style.setProperty(
                    "--ds-y",
                    "0px"
                );

            });

        }


        document.documentElement.addEventListener(

            "pointerleave",

            resetDiveSphereEffects

        );


        window.addEventListener(

            "blur",

            resetDiveSphereEffects

        );


        window.addEventListener(

            "scroll",

            resetDiveSphereEffects,

            { passive: true }

        );


        reducedMotion.addEventListener(

            "change",

            resetDiveSphereEffects

        );

    }


    // Run after HTML has loaded

    if (document.readyState === "loading") {

        document.addEventListener(

            "DOMContentLoaded",

            initDiveSphereEffects

        );

    } else {

        initDiveSphereEffects();

    }

})();
