// ========================================
// SMARTSUPPORT AI
// ========================================


// ========================================
// ELEMENTS
// ========================================

const ticketInput =
    document.getElementById("ticket");

const characterCount =
    document.getElementById("character-count");

const categoryCards =
    document.querySelectorAll(".category-card");

const analyzeButton =
    document.getElementById("analyze-button");

const emptyResult =
    document.getElementById("empty-result");

const analysisResult =
    document.getElementById("analysis-result");


const MAX_CHARS = 500;


let selectedCategory = null;


// ========================================
// CHARACTER COUNTER
// ========================================

function updateCharacterCount() {

    if (!ticketInput || !characterCount) {
        return;
    }


    if (ticketInput.value.length > MAX_CHARS) {

        ticketInput.value =
            ticketInput.value.substring(
                0,
                MAX_CHARS
            );

    }


    const count =
        ticketInput.value.length;


    characterCount.textContent =
        count;

}


ticketInput.addEventListener(
    "input",
    updateCharacterCount
);


// ========================================
// CATEGORY SELECTION
// ========================================

function selectCategory(type) {

    selectedCategory = type;


    categoryCards.forEach(
        (card) => {

            card.classList.toggle(
                "selected",
                card.dataset.type === type
            );

        }
    );

}


// ========================================
// EXAMPLES
// ========================================

function setExample(type) {

    const examples = {

        delivery:
            "My package was supposed to arrive three days ago but it still hasn't been delivered.",

        product:
            "My laptop arrived yesterday but the screen is completely black.",

        payment:
            "I was charged twice for the same order.",

        account:
            "I cannot log into my account even though my password is correct."

    };


    if (!examples[type]) {
        return;
    }


    ticketInput.value =
        examples[type];


    updateCharacterCount();


    selectCategory(type);


    ticketInput.focus();

}


// ========================================
// BADGE
// ========================================

function makeBadge(
    text,
    className
) {

    return `
        <span class="badge ${className}">
            ${text}
        </span>
    `;

}


// ========================================
// PRIORITY
// ========================================

function getPriorityBadge(priority) {

    const value =
        String(priority || "")
            .toLowerCase();


    if (value === "high") {

        return makeBadge(
            "🔴 High",
            "badge-high"
        );

    }


    if (value === "medium") {

        return makeBadge(
            "🟡 Medium",
            "badge-medium"
        );

    }


    return makeBadge(
        "🟢 Low",
        "badge-low"
    );

}


// ========================================
// SENTIMENT
// ========================================

function getSentimentBadge(sentiment) {

    const value =
        String(sentiment || "")
            .toLowerCase();


    if (value === "negative") {

        return makeBadge(
            "😟 Negative",
            "badge-negative"
        );

    }


    if (value === "positive") {

        return makeBadge(
            "😊 Positive",
            "badge-positive"
        );

    }


    return makeBadge(
        "😐 Neutral",
        "badge-neutral"
    );

}


// ========================================
// ANALYZE
// ========================================

async function analyzeTicket() {

    const text =
        ticketInput.value.trim();


    // ------------------------------------
    // EMPTY INPUT
    // ------------------------------------

    if (!text) {

        ticketInput.focus();


        ticketInput.style.borderColor =
            "#ef4444";


        setTimeout(
            () => {

                ticketInput.style.borderColor =
                    "";

            },
            1000
        );


        return;
    }


    // ------------------------------------
    // LOADING
    // ------------------------------------

    analyzeButton.disabled = true;


    analyzeButton.innerHTML =
        "&#10024; Analyzing...";


    emptyResult.classList.add(
        "hidden"
    );


    analysisResult.classList.remove(
        "hidden"
    );


    analysisResult.innerHTML = `

        <div class="loading-state">

            <div class="loading-spinner">
                &#10022;
            </div>

            <h3>
                Analyzing your issue...
            </h3>

            <p>
                SmartSupport AI is thinking.
            </p>

        </div>

    `;


    // ------------------------------------
    // API REQUEST
    // ------------------------------------

    try {

        const response =
            await fetch(
                "/analyze",
                {

                    method: "POST",

                    headers: {

                        "Content-Type":
                            "application/json"

                    },

                    body: JSON.stringify({

                        text: text

                    })

                }
            );


        // --------------------------------
        // SERVER ERROR
        // --------------------------------

        if (!response.ok) {

            throw new Error(
                `Server returned ${response.status}`
            );

        }


        // --------------------------------
        // GET JSON
        // --------------------------------

        const result =
            await response.json();


        console.log(
            "SmartSupport AI result:",
            result
        );


        // --------------------------------
        // DISPLAY RESULT
        // --------------------------------

        analysisResult.innerHTML = `

            <div class="result-header">

                <span class="result-sparkle">
                    &#10024;
                </span>

                <div>

                    <h3>
                        Here's what we found
                    </h3>

                    <p>
                        SmartSupport AI analyzed
                        your issue.
                    </p>

                </div>

            </div>


            <div class="result-row">

                <span class="result-label">
                    Category
                </span>

                <span class="result-value">
                    ${result.category || "Unknown"}
                </span>

            </div>


            <div class="result-row">

                <span class="result-label">
                    Priority
                </span>

                <span class="result-value">

                    ${getPriorityBadge(
                        result.priority
                    )}

                </span>

            </div>


            <div class="result-row">

                <span class="result-label">
                    Sentiment
                </span>

                <span class="result-value">

                    ${getSentimentBadge(
                        result.sentiment
                    )}

                </span>

            </div>


            <div class="result-block">

                <span class="result-label">
                    Recommended action
                </span>

                <p>
                    ${
                        result.action ||
                        "No recommendation available."
                    }
                </p>

            </div>


            <div class="result-block">

                <span class="result-label">
                    Suggested response
                </span>

                <p class="response-quote">

                    ${
                        result.response ||
                        "No response available."
                    }

                </p>

            </div>


            <button
                type="button"
                class="reset-button"
                onclick="resetAnalysis()"
            >
                Analyze another issue
            </button>

        `;


    }


    // ------------------------------------
    // ERROR
    // ------------------------------------

    catch (error) {

        console.error(
            "SmartSupport AI error:",
            error
        );


        analysisResult.innerHTML = `

            <div class="error-state">

                <div class="error-icon">
                    &#9888;
                </div>

                <h3>
                    Something went wrong
                </h3>

                <p>
                    We couldn't connect to the
                    SmartSupport server.
                </p>

                <small>
                    ${error.message}
                </small>

            </div>

        `;

    }


    // ------------------------------------
    // RESTORE BUTTON
    // ------------------------------------

    analyzeButton.disabled = false;


    analyzeButton.innerHTML =
        "&#10024; Analyze my issue";

}


// ========================================
// RESET
// ========================================

function resetAnalysis() {

    ticketInput.value = "";


    updateCharacterCount();


    selectCategory(null);


    analysisResult.classList.add(
        "hidden"
    );


    emptyResult.classList.remove(
        "hidden"
    );


    analyzeButton.disabled =
        false;


    analyzeButton.innerHTML =
        "&#10024; Analyze my issue";


    ticketInput.focus();

}


// ========================================
// INITIALIZE
// ========================================

updateCharacterCount();