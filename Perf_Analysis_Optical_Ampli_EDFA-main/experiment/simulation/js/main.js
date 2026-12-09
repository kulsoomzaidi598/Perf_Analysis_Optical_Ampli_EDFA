//Your JavaScript goes in here

// ===================================
// EDFA VIRTUAL LAB
// ===================================

// Sidebar menu
const menuBtn = document.getElementById("menuBtn");
const sidebar = document.getElementById("sidebar");

menuBtn.addEventListener("click", function () {
    sidebar.classList.toggle("active");
});

// ===================================
// INPUT PARAMETERS
// ===================================

const inputPower = document.getElementById("inputPower");
const pumpPower = document.getElementById("pumpPower");
const fiberLength = document.getElementById("fiberLength");
const wavelength = document.getElementById("wavelength");

// Display slider values
function updateValues() {
    document.getElementById("inputValue").textContent =
        inputPower.value + " dBm";

    document.getElementById("pumpValue").textContent =
        pumpPower.value + " mW";

    document.getElementById("lengthValue").textContent =
        fiberLength.value + " m";
}

inputPower.addEventListener("input", function () {
    updateValues();
    updatePerformanceGraphs();
});
pumpPower.addEventListener("input", function () {
    updateValues();
    updatePerformanceGraphs();
});
fiberLength.addEventListener("input", function () {
    updateValues();
    updatePerformanceGraphs();
});
wavelength.addEventListener("change", updatePerformanceGraphs);

// ===================================
// EDFA SIMULATION
// ===================================

function runSimulation() {

    const pin = Number(inputPower.value);
    const pump = Number(pumpPower.value);
    const length = Number(fiberLength.value);
    const wave = Number(wavelength.value);

    /*
      Simplified educational model.
      This is NOT a calibrated physical EDFA model.
      It illustrates how pump power, fiber length
      and wavelength can influence amplifier gain.
    */

    // Pump-dependent gain
    const pumpFactor = 1 - Math.exp(-pump / 65);

    // Fiber length factor
    const lengthFactor =
        Math.exp(-Math.pow((length - 15) / 13, 2));

    // Simplified wavelength factor
    let wavelengthFactor = 1;

    if (wave === 1530) {
        wavelengthFactor = 0.90;
    } else if (wave === 1560) {
        wavelengthFactor = 0.85;
    }

    // Approximate gain
    let gain = 27 * pumpFactor *
               lengthFactor * wavelengthFactor;

    // Illustrative gain compression at high input
    const compression =
        1 / (1 + Math.pow(10, (pin + 5) / 10));

    gain = gain * compression;

    // Calculate output power in dBm
    const pout = pin + gain;

    // Convert dBm into mW
    const outputMilliwatts = Math.pow(10, pout / 10);

    // Simplified illustrative noise figure estimate
    const noiseFigure = 5.0 + (0.025 * gain);

    // Display results
    document.getElementById("gainResult").textContent =
        gain.toFixed(2) + " dB";

    document.getElementById("outputResult").textContent =
        pout.toFixed(2) + " dBm";

    document.getElementById("milliwattResult").textContent =
        outputMilliwatts.toFixed(4) + " mW";

    document.getElementById("noiseResult").textContent =
        noiseFigure.toFixed(2) + " dB";

    // Update gain bar
    const barWidth = Math.min((gain / 27) * 100, 100);

    document.getElementById("gainBar").style.width =
        barWidth + "%";

    // Performance analysis
    let analysis = "";

    if (gain >= 18) {
        analysis = "High simulated gain. The selected parameters provide strong amplification in this educational model.";
    } else if (gain >= 10) {
        analysis = "Moderate simulated gain. Try changing pump power or fiber length.";
    } else {
        analysis = "Low simulated gain. Increase pump power or adjust fiber length to explore the effect.";
    }

    document.getElementById("analysisText").textContent =
        analysis;
}

// ===================================
// RESET SIMULATION
// ===================================

function resetSimulation() {

    inputPower.value = -20;
    pumpPower.value = 100;
    fiberLength.value = 15;
    wavelength.value = 1550;

    updateValues();

    document.getElementById("gainResult").textContent = "-- dB";
    document.getElementById("outputResult").textContent = "-- dBm";
    document.getElementById("milliwattResult").textContent = "-- mW";
    document.getElementById("noiseResult").textContent = "-- dB";

    document.getElementById("gainBar").style.width = "0%";

    document.getElementById("analysisText").textContent =
        "Run the simulation to view performance analysis.";

    if (typeof updatePerformanceGraphs === "function") {
        updatePerformanceGraphs();
    }
}

// Initialize slider displays
updateValues();

// ===================================
// PRETEST AND POSTTEST (DYNAMIC BANK)
// ===================================

const QUIZ_QUESTION_COUNT = 12;

const QUIZ_BANKS = {
    pretest: [
        {
            id: "pre-1",
            question: "What does EDFA stand for?",
            options: [
                "Electronic Data Fiber Amplifier",
                "Erbium-Doped Fiber Amplifier",
                "Energy Distribution Fiber Array",
                "Enhanced Digital Fiber Adapter"
            ],
            answer: 1
        },
        {
            id: "pre-2",
            question: "Which rare-earth dopant element is used in an EDFA fiber core?",
            options: ["Silicon", "Copper", "Erbium", "Germanium"],
            answer: 2
        },
        {
            id: "pre-3",
            question: "Which signal wavelength window is most commonly amplified by an EDFA?",
            options: ["850 nm", "1310 nm", "1550 nm", "450 nm"],
            answer: 2
        },
        {
            id: "pre-4",
            question: "Which physical phenomenon is primarily responsible for signal amplification in an EDFA?",
            options: [
                "Stimulated emission",
                "Total internal reflection",
                "Chromatic dispersion",
                "Rayleigh scattering"
            ],
            answer: 0
        },
        {
            id: "pre-5",
            question: "What are the two standard pump laser wavelengths used in an EDFA?",
            options: [
                "650 nm and 850 nm",
                "980 nm and 1480 nm",
                "1310 nm and 1625 nm",
                "400 nm and 700 nm"
            ],
            answer: 1
        },
        {
            id: "pre-6",
            question: "Why does an EDFA not require optical-to-electrical-to-optical (O-E-O) conversion?",
            options: [
                "It stores light inside a battery",
                "It amplifies the light signal directly inside the optical fiber",
                "It converts optical signals into radio waves",
                "It removes the cladding from the fiber"
            ],
            answer: 1
        },
        {
            id: "pre-7",
            question: "Which component combines the 1550 nm input signal and the pump laser into the erbium-doped fiber?",
            options: [
                "Optical Attenuator",
                "WDM Coupler",
                "Photodiode",
                "Electrical Modulator"
            ],
            answer: 1
        },
        {
            id: "pre-8",
            question: "What is the role of an optical isolator in an EDFA?",
            options: [
                "To increase pump laser frequency",
                "To convert dBm into watts",
                "To block backward reflections and prevent lasing",
                "To cool down the fiber core"
            ],
            answer: 2
        },
        {
            id: "pre-9",
            question: "What does 'dBm' represent in optical communication?",
            options: [
                "Power level referenced to 1 milliwatt (mW)",
                "Distance measured in meters",
                "Dispersion per millimeter",
                "Data bandwidth per minute"
            ],
            answer: 0
        },
        {
            id: "pre-10",
            question: "What linear power in milliwatts corresponds to 0 dBm?",
            options: ["0 mW", "0.1 mW", "1 mW", "10 mW"],
            answer: 2
        },
        {
            id: "pre-11",
            question: "Why is optical amplification needed in long-distance fiber links?",
            options: [
                "To compensate for signal attenuation along the fiber",
                "To change the fiber refractive index",
                "To increase signal wavelength above 2000 nm",
                "To turn single-mode fiber into multimode fiber"
            ],
            answer: 0
        },
        {
            id: "pre-12",
            question: "What is the function of the pump laser in an EDFA?",
            options: [
                "To decode the digital data bits",
                "To supply energy that excites erbium ions to a higher energy state",
                "To measure the fiber length",
                "To attenuate excess noise"
            ],
            answer: 1
        },
        {
            id: "pre-13",
            question: "Which condition is required for stimulated emission to dominate over absorption?",
            options: [
                "Zero pump power",
                "Population inversion",
                "Complete fiber bending",
                "Thermal shutdown"
            ],
            answer: 1
        },
        {
            id: "pre-14",
            question: "In which unit is Optical Gain (G) usually expressed?",
            options: ["mW", "nm", "dB", "m"],
            answer: 2
        },
        {
            id: "pre-15",
            question: "Which optical band (1530 nm to 1565 nm) matches the standard EDFA operating region?",
            options: ["O-band", "C-band", "U-band", "X-band"],
            answer: 1
        },
        {
            id: "pre-16",
            question: "What does Pin denote in an EDFA block diagram?",
            options: [
                "Pump laser current",
                "Input optical signal power",
                "Internal fiber loss",
                "Isolation factor"
            ],
            answer: 1
        },
        {
            id: "pre-17",
            question: "What is the typical unit of Erbium-Doped Fiber length (L) used inside an EDFA?",
            options: ["Kilometers (km)", "Meters (m)", "Light-years", "Nanometers (nm)"],
            answer: 1
        },
        {
            id: "pre-18",
            question: "Which glass material forms the host medium of a standard erbium-doped fiber?",
            options: ["Silica (SiO2)", "Polystyrene", "Quartz crystal plate", "Copper alloy"],
            answer: 0
        },
        {
            id: "pre-19",
            question: "In a Wavelength Division Multiplexing (WDM) system, why is EDFA preferred?",
            options: [
                "It can amplify multiple optical channels simultaneously",
                "It only works on coaxial cables",
                "It blocks all wavelengths except 850 nm",
                "It requires separate electronics for every channel"
            ],
            answer: 0
        },
        {
            id: "pre-20",
            question: "What does spontaneous emission inside an EDFA produce?",
            options: [
                "Amplified Spontaneous Emission (ASE) noise",
                "Zero dispersion",
                "Higher bit rate",
                "Pump wavelength doubling"
            ],
            answer: 0
        },
        {
            id: "pre-21",
            question: "Which basic formula gives Optical Gain in dB from input and output power in dBm?",
            options: [
                "G = Pout(dBm) + Pin(dBm)",
                "G = Pout(dBm) - Pin(dBm)",
                "G = Pin(dBm) / Pout(dBm)",
                "G = Pout(dBm) * Pin(dBm)"
            ],
            answer: 1
        },
        {
            id: "pre-22",
            question: "What happens to the energy of erbium ions when they absorb 980 nm pump photons?",
            options: [
                "They drop to a lower energy level",
                "They become excited to a higher energy level",
                "They leave the fiber core",
                "They convert into electrons in copper wire"
            ],
            answer: 1
        }
    ],
    posttest: [
        {
            id: "post-1",
            question: "If Input Power Pin = -20 dBm and Optical Gain G = 22 dB, what is the Output Power Pout?",
            options: ["-42 dBm", "2 dBm", "22 dBm", "-2 dBm"],
            answer: 1
        },
        {
            id: "post-2",
            question: "In the simulation, what happens to Optical Gain when Pump Power increases from 20 mW toward 200 mW (other parameters fixed)?",
            options: [
                "Gain decreases linearly to zero",
                "Gain rises rapidly at first and then begins to level off (saturate)",
                "Gain stays constant at 0 dB",
                "Gain becomes negative"
            ],
            answer: 1
        },
        {
            id: "post-3",
            question: "When Input Signal Power (Pin) is fixed, how does Output Power (Pout) change as Gain increases?",
            options: [
                "Output power decreases",
                "Output power increases",
                "Output power becomes zero",
                "Output power stays unchanged"
            ],
            answer: 1
        },
        {
            id: "post-4",
            question: "In the Gain vs Fiber Length experiment, why does gain drop if the erbium-doped fiber is made excessively long?",
            options: [
                "Pump power depletes and unpumped fiber reabsorbs the signal",
                "The wavelength changes from 1550 nm to 850 nm",
                "The WDM coupler disconnects",
                "Input power increases automatically"
            ],
            answer: 0
        },
        {
            id: "post-5",
            question: "Why is Optical Gain low when the erbium-doped fiber length is very short (e.g., 1–2 m)?",
            options: [
                "Too much stimulated emission occurs",
                "There are too few erbium ions and insufficient pump absorption",
                "Noise figure becomes negative",
                "Input power exceeds pump power"
            ],
            answer: 1
        },
        {
            id: "post-6",
            question: "If Output Power is +10 dBm, what is the equivalent power in milliwatts (mW)?",
            options: ["1 mW", "10 mW", "100 mW", "0.1 mW"],
            answer: 1
        },
        {
            id: "post-7",
            question: "What causes gain compression (reduction in gain) when Input Signal Power is set very high (near 0 dBm)?",
            options: [
                "Pump laser turns off",
                "Population inversion is depleted by the strong input signal (gain saturation)",
                "Fiber length shrinks",
                "Wavelength shifts to 980 nm"
            ],
            answer: 1
        },
        {
            id: "post-8",
            question: "Across the three simulated signal wavelengths (1530 nm, 1550 nm, 1560 nm), which provides the highest gain in the model?",
            options: ["1530 nm", "1550 nm", "1560 nm", "All give zero gain"],
            answer: 1
        },
        {
            id: "post-9",
            question: "If Input Power is -15 dBm and Output Power is +5 dBm, what is the Optical Gain?",
            options: ["10 dB", "-10 dB", "20 dB", "75 dB"],
            answer: 2
        },
        {
            id: "post-10",
            question: "What does a higher Noise Figure (NF) indicate about an EDFA's output signal?",
            options: [
                "Better signal quality and lower noise",
                "Greater degradation of Signal-to-Noise Ratio (SNR) due to ASE",
                "Zero spontaneous emission",
                "Higher pump efficiency without noise"
            ],
            answer: 1
        },
        {
            id: "post-11",
            question: "Why does 980 nm pumping generally achieve a lower Noise Figure than 1480 nm pumping?",
            options: [
                "980 nm achieves higher population inversion at the input end",
                "1480 nm cannot excite erbium ions",
                "980 nm blocks the 1550 nm signal",
                "1480 nm converts optical signal to electrical current"
            ],
            answer: 0
        },
        {
            id: "post-12",
            question: "In the simulation's Gain vs Fiber Length graph, around what length does the EDFA reach peak gain?",
            options: ["1 m", "Around 15 m", "100 m", "0.5 m"],
            answer: 1
        },
        {
            id: "post-13",
            question: "Which observation correctly summarizes a Gain vs Pump Power curve?",
            options: [
                "Gain is zero at high pump power and maximum at 0 mW",
                "Higher pump power excites more Er3+ ions, increasing gain up to saturation",
                "Pump power has no effect on optical gain",
                "Gain oscillates between positive and negative values"
            ],
            answer: 1
        },
        {
            id: "post-14",
            question: "If an EDFA has Output Power = 0 dBm, how many milliwatts (mW) is that?",
            options: ["0 mW", "1 mW", "10 mW", "100 mW"],
            answer: 1
        },
        {
            id: "post-15",
            question: "How is Optical Gain (dB) calculated from linear power ratio Pout / Pin?",
            options: [
                "G = 10 * log10(Pout / Pin)",
                "G = 20 * (Pout - Pin)",
                "G = Pin / Pout",
                "G = log10(Pin * Pout)"
            ],
            answer: 0
        },
        {
            id: "post-16",
            question: "What happens to the Output Power in mW when Gain increases by 3 dB at fixed input power?",
            options: [
                "It halves",
                "It approximately doubles",
                "It increases by 3 mW exactly",
                "It stays the same"
            ],
            answer: 1
        },
        {
            id: "post-17",
            question: "Which parameter combination yields high small-signal gain in the EDFA simulation?",
            options: [
                "Low input power (-20 dBm), strong pump power (150–200 mW), and ~15 m fiber at 1550 nm",
                "High input power (0 dBm), minimal pump power (10 mW), and 1 m fiber",
                "High input power (0 dBm), 30 m fiber, and 10 mW pump",
                "Zero pump power and 1560 nm wavelength"
            ],
            answer: 0
        },
        {
            id: "post-18",
            question: "In the simulation's Observation Table, which values are recorded every time you click Run Simulation?",
            options: [
                "Input Power, Pump Power, Fiber Length, Gain, and Output Power",
                "Only Student Name and Feedback",
                "Only Wavelength and Isolation",
                "Cable diameter and core refractive index"
            ],
            answer: 0
        },
        {
            id: "post-19",
            question: "Why does Noise Figure (NF) increase slightly with higher simulated gain in the model?",
            options: [
                "Higher amplification also amplifies spontaneous emission (ASE) noise",
                "Input signal wavelength shifts to 850 nm",
                "Output power becomes smaller than input power",
                "The WDM coupler stops passing pump light"
            ],
            answer: 0
        },
        {
            id: "post-20",
            question: "If Pin = -25 dBm and the EDFA produces a gain of 25 dB, what is Pout in mW?",
            options: ["0 mW", "1 mW", "25 mW", "10 mW"],
            answer: 1
        },
        {
            id: "post-21",
            question: "What is the main advantage of exporting the Experimental Observation Table as CSV?",
            options: [
                "It boosts pump power above 200 mW",
                "It allows comparing multiple parameter runs and plotting trends externally",
                "It permanently deletes all readings",
                "It converts the web page into an optical fiber"
            ],
            answer: 1
        },
        {
            id: "post-22",
            question: "If you keep Pump Power at 100 mW and Fiber Length at 15 m, switching wavelength from 1550 nm to 1560 nm in the simulation will:",
            options: [
                "Slightly reduce the simulated gain",
                "Double the simulated gain",
                "Set Noise Figure to 0 dB",
                "Clear the observation table"
            ],
            answer: 0
        }
    ]
};

const quizState = {
    pretest: { attempt: 0, currentQuestions: [], previousIds: new Set() },
    posttest: { attempt: 0, currentQuestions: [], previousIds: new Set() }
};

function shuffleArray(items) {
    const copy = items.slice();
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const temp = copy[i];
        copy[i] = copy[j];
        copy[j] = temp;
    }
    return copy;
}

/**
 * Pick QUIZ_QUESTION_COUNT questions, prioritizing questions not shown in the previous attempt,
 * and shuffle each question's option order.
 */
function selectNextQuestions(bank, previousIds, count) {
    const unseen = shuffleArray(bank.filter(q => !previousIds.has(q.id)));
    const seen = shuffleArray(bank.filter(q => previousIds.has(q.id)));
    const selected = unseen.concat(seen).slice(0, count);

    return shuffleArray(selected).map(item => {
        const indexedOptions = item.options.map((text, idx) => ({
            text: text,
            isCorrect: idx === item.answer
        }));
        const shuffledOptions = shuffleArray(indexedOptions);
        const correctIndex = shuffledOptions.findIndex(opt => opt.isCorrect);

        return {
            id: item.id,
            question: item.question,
            options: shuffledOptions.map(opt => opt.text),
            correctIndex: correctIndex
        };
    });
}

/**
 * Render a fresh randomized set of questions for 'pretest' or 'posttest'.
 */
function renderQuiz(type) {
    const bank = QUIZ_BANKS[type];
    const state = quizState[type];
    const container = document.getElementById(type + "Questions");
    const meta = document.getElementById(type + "Meta");

    if (!bank || !state || !container) {
        return;
    }

    const nextQuestions = selectNextQuestions(bank, state.previousIds, QUIZ_QUESTION_COUNT);
    state.currentQuestions = nextQuestions;
    state.previousIds = new Set(nextQuestions.map(q => q.id));

    if (meta) {
        const setNumber = state.attempt + 1;
        meta.textContent =
            "Set #" + setNumber + " • " + nextQuestions.length +
            " Questions (from " + bank.length + "-question " +
            (type === "pretest" ? "Pretest" : "Posttest") + " bank)";
    }

    container.innerHTML = "";
    const letters = ["a", "b", "c", "d"];

    nextQuestions.forEach((q, qIndex) => {
        const card = document.createElement("div");
        card.className = "question";

        const title = document.createElement("p");
        title.textContent = (qIndex + 1) + ". " + q.question;
        card.appendChild(title);

        q.options.forEach((optionText, optIndex) => {
            const label = document.createElement("label");
            const radio = document.createElement("input");
            radio.type = "radio";
            radio.name = type + "_q_" + qIndex;
            radio.value = letters[optIndex];

            label.appendChild(radio);
            label.appendChild(document.createTextNode(" " + optionText));
            card.appendChild(label);
        });

        container.appendChild(card);
    });
}

/**
 * Evaluate the current quiz attempt, show score & answer review,
 * and immediately load a new set of questions for the next attempt.
 */
function checkQuiz(type) {
    const state = quizState[type];
    const resultElement = document.getElementById(type + "Result");

    if (!state || !resultElement || state.currentQuestions.length === 0) {
        return;
    }

    const letters = ["a", "b", "c", "d"];
    const questions = state.currentQuestions;
    let score = 0;
    const reviewItems = [];

    questions.forEach((q, qIndex) => {
        const selected = document.querySelector(
            'input[name="' + type + '_q_' + qIndex + '"]:checked'
        );
        const selectedIndex = selected ? letters.indexOf(selected.value) : -1;
        const isCorrect = selectedIndex === q.correctIndex;

        if (isCorrect) {
            score++;
        }

        reviewItems.push({
            number: qIndex + 1,
            question: q.question,
            yourAnswer: selectedIndex >= 0 ? q.options[selectedIndex] : "Not answered",
            correctAnswer: q.options[q.correctIndex],
            isCorrect: isCorrect
        });
    });

    state.attempt += 1;
    const total = questions.length;
    const percent = Math.round((score / total) * 100);
    const passed = percent >= 60;

    resultElement.className = "quiz-summary visible" + (passed ? "" : " needs-work");
    resultElement.innerHTML = "";

    const scoreTitle = document.createElement("div");
    scoreTitle.className = "quiz-score-title";
    scoreTitle.textContent =
        "Attempt #" + state.attempt + " Score: " + score + " / " + total +
        " (" + percent + "%) — " +
        (score === total ? "Excellent!" : passed ? "Good Job!" : "Keep Practicing!");
    resultElement.appendChild(scoreTitle);

    const refreshNote = document.createElement("p");
    refreshNote.className = "quiz-refresh-note";
    refreshNote.textContent =
        "A new set of " + total + " questions has been loaded below for your next attempt.";
    resultElement.appendChild(refreshNote);

    const details = document.createElement("details");
    details.className = "quiz-review-details";
    const summary = document.createElement("summary");
    summary.textContent = "View Attempt #" + state.attempt + " Answer Review";
    details.appendChild(summary);

    const reviewList = document.createElement("div");
    reviewList.className = "quiz-review-list";

    reviewItems.forEach(item => {
        const row = document.createElement("div");
        row.className = "quiz-review-item " + (item.isCorrect ? "correct" : "wrong");

        const qLine = document.createElement("strong");
        qLine.textContent = item.number + ". " + item.question;
        row.appendChild(qLine);

        const ansLine = document.createElement("div");
        ansLine.textContent = item.isCorrect
            ? "Your Answer: " + item.yourAnswer + " (Correct)"
            : "Your Answer: " + item.yourAnswer + " | Correct Answer: " + item.correctAnswer;
        row.appendChild(ansLine);

        reviewList.appendChild(row);
    });

    details.appendChild(reviewList);
    resultElement.appendChild(details);

    // Immediately change questions after every submission
    renderQuiz(type);

    resultElement.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

// Render initial Pretest & Posttest questions on load
renderQuiz("pretest");
renderQuiz("posttest");

// ===================================
// FEEDBACK FORM
// ===================================

document.getElementById("feedbackForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("studentName").value;
        const feedback = document.getElementById("feedbackText").value;

        if (name.trim() === "" || feedback.trim() === "") {
            return;
        }

        document.getElementById("feedbackResult").textContent =
            "Thank you, " + name +
            "! Your feedback has been recorded for this session.";

        this.reset();
    });
    
// ===================================
// EDFA PERFORMANCE ANALYSIS
// ===================================

let observations = [];

// Calculate gain using the same educational model
function calculateGain(pin, pump, length, wave) {

    const pumpFactor = 1 - Math.exp(-pump / 65);

    const lengthFactor =
        Math.exp(-Math.pow((length - 15) / 13, 2));

    let wavelengthFactor = 1;

    if (wave === 1530) {
        wavelengthFactor = 0.90;
    } else if (wave === 1560) {
        wavelengthFactor = 0.85;
    }

    const compression =
        1 / (1 + Math.pow(10, (pin + 5) / 10));

    return 27 * pumpFactor *
        lengthFactor * wavelengthFactor * compression;
}


// Save current experimental observation
function saveObservation(pin, pump, length, gain) {

    const output = pin + gain;

    observations.push({
        input: pin,
        pump: pump,
        length: length,
        gain: gain,
        output: output
    });

    updateObservationTable();
}


// Display observation table
function updateObservationTable() {

    const tbody = document.getElementById("observationBody");

    tbody.innerHTML = "";

    observations.forEach((item, index) => {

        const row = document.createElement("tr");

        const values = [
            index + 1,
            item.input.toFixed(2),
            item.pump,
            item.length,
            item.gain.toFixed(2),
            item.output.toFixed(2)
        ];

        values.forEach(value => {

            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);

        });

        tbody.appendChild(row);
    });
}


// ===================================
// GRAPH VIEW STATE (2D DEFAULT + 3D)
// ===================================

let graphMode = "2d";

const graph3DView = {
    pumpGraph: { yaw: -0.62, pitch: 0.44 },
    lengthGraph: { yaw: -0.62, pitch: 0.44 }
};

const graphHoverIndex = {
    pumpGraph: -1,
    lengthGraph: -1
};

const graphRendered2D = {};

function setGraphMode(mode) {
    graphMode = mode === "3d" ? "3d" : "2d";

    const mode2DBtn = document.getElementById("mode2DBtn");
    const mode3DBtn = document.getElementById("mode3DBtn");
    const reset3DBtn = document.getElementById("reset3DBtn");
    const pumpCanvas = document.getElementById("pumpGraph");
    const lengthCanvas = document.getElementById("lengthGraph");
    const pumpHint = document.getElementById("pumpGraphHint");
    const lengthHint = document.getElementById("lengthGraphHint");

    if (mode2DBtn) mode2DBtn.classList.toggle("active", graphMode === "2d");
    if (mode3DBtn) mode3DBtn.classList.toggle("active", graphMode === "3d");
    if (reset3DBtn) reset3DBtn.hidden = graphMode !== "3d";

    [pumpCanvas, lengthCanvas].forEach(canvas => {
        if (canvas) {
            canvas.classList.toggle("is-3d", graphMode === "3d");
        }
    });

    const hintText = graphMode === "3d"
        ? "Drag on the graph to rotate the 3D surface · Highlighted curve shows your active setting."
        : "Hover over points to inspect exact Gain values.";

    if (pumpHint) pumpHint.textContent = hintText;
    if (lengthHint) lengthHint.textContent = hintText;

    updatePerformanceGraphs();
}

function reset3DAngle() {
    graph3DView.pumpGraph = { yaw: -0.62, pitch: 0.44 };
    graph3DView.lengthGraph = { yaw: -0.62, pitch: 0.44 };
    updatePerformanceGraphs();
}

function getGainColor(ratio, shade = 1) {
    const t = Math.max(0, Math.min(1, ratio));
    const stops = [
        [24, 108, 168],   // Deep blue
        [22, 168, 184],   // Cyan-teal
        [48, 186, 120],   // Emerald
        [245, 178, 42],   // Warm amber
        [237, 104, 42]    // Peak coral-orange
    ];

    const scaled = t * (stops.length - 1);
    const idx = Math.min(stops.length - 2, Math.floor(scaled));
    const frac = scaled - idx;
    const c1 = stops[idx];
    const c2 = stops[idx + 1];

    const r = Math.round((c1[0] + (c2[0] - c1[0]) * frac) * shade);
    const g = Math.round((c1[1] + (c2[1] - c1[1]) * frac) * shade);
    const b = Math.round((c1[2] + (c2[2] - c1[2]) * frac) * shade);

    return "rgb(" +
        Math.max(0, Math.min(255, r)) + "," +
        Math.max(0, Math.min(255, g)) + "," +
        Math.max(0, Math.min(255, b)) + ")";
}

// ===================================
// DRAW ATTRACTIVE 2D GRAPH
// ===================================

function drawGraph(canvasId, labels, values, xLabel, activeIndex, subtitle) {

    const canvas = document.getElementById(canvasId);
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    const width = canvas.width;
    const height = canvas.height;

    ctx.clearRect(0, 0, width, height);

    const left = 76;
    const right = 30;
    const top = 46;
    const bottom = 72;

    const graphWidth = width - left - right;
    const graphHeight = height - top - bottom;
    const maxValue = Math.ceil((Math.max(10, ...values) * 1.15) / 5) * 5;

    // Subtle card background
    const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
    bgGrad.addColorStop(0, "#ffffff");
    bgGrad.addColorStop(1, "#f5faff");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    // Top metadata & legend bar
    if (subtitle) {
        ctx.fillStyle = "#3c586d";
        ctx.font = "600 12px 'Segoe UI', Arial, sans-serif";
        ctx.textAlign = "left";
        ctx.fillText(subtitle, left, 24);
    }

    ctx.textAlign = "right";
    ctx.font = "12px 'Segoe UI', Arial, sans-serif";
    ctx.fillStyle = "#168bb8";
    ctx.fillText("━━ Gain Curve", width - right - 125, 24);
    ctx.fillStyle = "#ed762a";
    ctx.fillText("● Active / Hover", width - right, 24);

    // Horizontal grid & Y-axis labels
    ctx.font = "12px 'Segoe UI', Arial, sans-serif";
    ctx.textAlign = "right";

    for (let i = 0; i <= 5; i++) {
        const y = top + (graphHeight * i) / 5;

        ctx.save();
        ctx.strokeStyle = i === 5 ? "#5c7b93" : "#dce8f2";
        ctx.lineWidth = i === 5 ? 1.8 : 1;
        if (i < 5) ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(left, y);
        ctx.lineTo(width - right, y);
        ctx.stroke();
        ctx.restore();

        // Small tick mark on Y-axis
        ctx.beginPath();
        ctx.strokeStyle = "#5c7b93";
        ctx.lineWidth = 1.5;
        ctx.moveTo(left - 5, y);
        ctx.lineTo(left, y);
        ctx.stroke();

        const value = (maxValue * (5 - i)) / 5;
        ctx.fillStyle = "#486173";
        ctx.fillText(value.toFixed(1), left - 9, y + 4);
    }

    // Left axis spine
    ctx.beginPath();
    ctx.strokeStyle = "#5c7b93";
    ctx.lineWidth = 1.8;
    ctx.moveTo(left, top);
    ctx.lineTo(left, top + graphHeight);
    ctx.stroke();

    const coords = values.map((value, index) => ({
        x: left + (index / Math.max(1, values.length - 1)) * graphWidth,
        y: top + graphHeight - (value / maxValue) * graphHeight,
        value: value,
        label: labels[index]
    }));

    graphRendered2D[canvasId] = { coords: coords, xLabel: xLabel };

    // Vertical gridlines & X-axis tick marks
    coords.forEach(pt => {
        ctx.save();
        ctx.strokeStyle = "#eaf2f8";
        ctx.lineWidth = 1;
        ctx.setLineDash([3, 4]);
        ctx.beginPath();
        ctx.moveTo(pt.x, top);
        ctx.lineTo(pt.x, top + graphHeight);
        ctx.stroke();
        ctx.restore();

        ctx.beginPath();
        ctx.strokeStyle = "#5c7b93";
        ctx.lineWidth = 1.5;
        ctx.moveTo(pt.x, top + graphHeight);
        ctx.lineTo(pt.x, top + graphHeight + 5);
        ctx.stroke();
    });

    // Gradient area fill under curve
    if (coords.length > 1) {
        const areaGrad = ctx.createLinearGradient(0, top, 0, top + graphHeight);
        areaGrad.addColorStop(0, "rgba(22, 139, 184, 0.28)");
        areaGrad.addColorStop(1, "rgba(22, 139, 184, 0.02)");

        ctx.beginPath();
        ctx.moveTo(coords[0].x, top + graphHeight);
        coords.forEach(pt => ctx.lineTo(pt.x, pt.y));
        ctx.lineTo(coords[coords.length - 1].x, top + graphHeight);
        ctx.closePath();
        ctx.fillStyle = areaGrad;
        ctx.fill();
    }

    // Smooth curve stroke
    ctx.save();
    ctx.beginPath();
    ctx.strokeStyle = "#168bb8";
    ctx.lineWidth = 3.5;
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    coords.forEach((pt, idx) => {
        if (idx === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
    });
    ctx.stroke();
    ctx.restore();

    const hoverIdx = graphHoverIndex[canvasId];
    const focusIdx = hoverIdx >= 0 && hoverIdx < coords.length ? hoverIdx : activeIndex;

    // Crosshairs for focused point
    if (focusIdx >= 0 && focusIdx < coords.length) {
        const fpt = coords[focusIdx];
        ctx.save();
        ctx.strokeStyle = "rgba(237, 118, 42, 0.55)";
        ctx.lineWidth = 1.4;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(fpt.x, fpt.y);
        ctx.lineTo(fpt.x, top + graphHeight);
        ctx.moveTo(fpt.x, fpt.y);
        ctx.lineTo(left, fpt.y);
        ctx.stroke();
        ctx.restore();
    }

    // Data points & X-axis labels
    coords.forEach((pt, index) => {
        const isFocus = index === focusIdx;

        if (isFocus) {
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, 10.5, 0, Math.PI * 2);
            ctx.fillStyle = "rgba(237, 118, 42, 0.22)";
            ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(pt.x, pt.y, isFocus ? 6.5 : 4.8, 0, Math.PI * 2);
        ctx.fillStyle = isFocus ? "#f36c21" : "#ed762a";
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = "#ffffff";
        ctx.stroke();

        ctx.fillStyle = isFocus ? "#1f4b66" : "#4d6475";
        ctx.font = (isFocus ? "bold " : "") + "12px 'Segoe UI', Arial, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(pt.label, pt.x, top + graphHeight + 22);
    });

    // Tooltip for hovered or active point
    if (focusIdx >= 0 && focusIdx < coords.length) {
        const pt = coords[focusIdx];
        const tipText = xLabel.split(" (")[0] + ": " + pt.label + "  |  Gain: " + pt.value.toFixed(2) + " dB";
        ctx.font = "bold 12px 'Segoe UI', Arial, sans-serif";
        const textWidth = ctx.measureText(tipText).width;
        const boxW = textWidth + 20;
        const boxH = 26;
        let boxX = pt.x - boxW / 2;
        boxX = Math.max(left, Math.min(width - right - boxW, boxX));
        const boxY = Math.max(top + 4, pt.y - 38);

        ctx.fillStyle = "rgba(23, 56, 82, 0.92)";
        ctx.beginPath();
        if (ctx.roundRect) {
            ctx.roundRect(boxX, boxY, boxW, boxH, 6);
        } else {
            ctx.rect(boxX, boxY, boxW, boxH);
        }
        ctx.fill();

        ctx.fillStyle = "#ffffff";
        ctx.textAlign = "center";
        ctx.fillText(tipText, boxX + boxW / 2, boxY + 17);
    }

    // Axis titles
    ctx.fillStyle = "#204660";
    ctx.font = "bold 13.5px 'Segoe UI', Arial, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(xLabel, left + graphWidth / 2, height - 12);

    ctx.save();
    ctx.translate(20, top + graphHeight / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText("Optical Gain (dB)", 0, 0);
    ctx.restore();
}

// ===================================
// DRAW INTERACTIVE 3D SURFACE GRAPH
// ===================================

function draw3DSurfaceGraph(config) {
    const canvas = document.getElementById(config.canvasId);
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    const width = canvas.width;
    const height = canvas.height;
    const view = graph3DView[config.canvasId] || { yaw: -0.62, pitch: 0.44 };

    ctx.clearRect(0, 0, width, height);

    // Studio light-gradient backdrop
    const bg = ctx.createLinearGradient(0, 0, 0, height);
    bg.addColorStop(0, "#f7fbff");
    bg.addColorStop(1, "#e7f1fa");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, width, height);

    const xVals = config.xValues;
    const zVals = config.zValues;
    const rows = zVals.length;
    const cols = xVals.length;

    let maxGain = 10;
    const grid = [];

    for (let r = 0; r < rows; r++) {
        const rowArr = [];
        for (let c = 0; c < cols; c++) {
            const g = config.getValue(xVals[c], zVals[r]);
            if (g > maxGain) maxGain = g;
            rowArr.push(g);
        }
        grid.push(rowArr);
    }
    maxGain = Math.ceil((maxGain * 1.15) / 5) * 5;

    const yaw = view.yaw;
    const pitch = view.pitch;
    const cosY = Math.cos(yaw);
    const sinY = Math.sin(yaw);
    const cosX = Math.cos(pitch);
    const sinX = Math.sin(pitch);
    const cx = width * 0.51;
    const cy = height * 0.54;
    const fov = Math.min(width, height) * 1.15;
    const camDist = 4.45;

    function project(nx, ny, nz) {
        const x1 = nx * cosY - nz * sinY;
        const z1 = nx * sinY + nz * cosY;
        const y2 = ny * cosX - z1 * sinX;
        const z2 = ny * sinX + z1 * cosX;
        const scale = fov / (camDist + z2);
        return {
            sx: cx + x1 * scale,
            sy: cy - y2 * scale,
            depth: z2
        };
    }

    const yFloor = -0.82;
    const yCeil = 0.88;
    const toNX = idx => -1 + (2 * idx) / Math.max(1, cols - 1);
    const toNZ = idx => -1 + (2 * idx) / Math.max(1, rows - 1);
    const toNY = gain => yFloor + ((yCeil - yFloor) * gain) / maxGain;

    // Identify back corner (max depth) & leftmost corner (min sx) of 3D bounding box
    const corners = [
        { nx: -1, nz: -1 },
        { nx: 1, nz: -1 },
        { nx: 1, nz: 1 },
        { nx: -1, nz: 1 }
    ].map(c => ({ ...c, p: project(c.nx, yFloor, c.nz) }));

    let backCorner = corners[0];
    let leftCorner = corners[0];
    corners.forEach(c => {
        if (c.p.depth > backCorner.p.depth) backCorner = c;
        if (c.p.sx < leftCorner.p.sx) leftCorner = c;
    });

    const backX = backCorner.nx;
    const backZ = backCorner.nz;
    const frontX = -backX;
    const frontZ = -backZ;

    // Translucent back-wall panels for clean 3D depth
    function fillWall(nx1, nz1, nx2, nz2) {
        const b1 = project(nx1, yFloor, nz1);
        const b2 = project(nx2, yFloor, nz2);
        const t2 = project(nx2, yCeil, nz2);
        const t1 = project(nx1, yCeil, nz1);
        ctx.beginPath();
        ctx.moveTo(b1.sx, b1.sy);
        ctx.lineTo(b2.sx, b2.sy);
        ctx.lineTo(t2.sx, t2.sy);
        ctx.lineTo(t1.sx, t1.sy);
        ctx.closePath();
        ctx.fillStyle = "rgba(255, 255, 255, 0.52)";
        ctx.fill();
        ctx.strokeStyle = "#cadbe8";
        ctx.lineWidth = 1;
        ctx.stroke();
    }

    fillWall(backX, backZ, frontX, backZ);
    fillWall(backX, backZ, backX, frontZ);

    // 3D Floor Base & Grid Lines
    const fl00 = project(-1, yFloor, -1);
    const fl10 = project(1, yFloor, -1);
    const fl11 = project(1, yFloor, 1);
    const fl01 = project(-1, yFloor, 1);
    ctx.beginPath();
    ctx.moveTo(fl00.sx, fl00.sy);
    ctx.lineTo(fl10.sx, fl10.sy);
    ctx.lineTo(fl11.sx, fl11.sy);
    ctx.lineTo(fl01.sx, fl01.sy);
    ctx.closePath();
    ctx.fillStyle = "rgba(235, 244, 252, 0.72)";
    ctx.fill();

    ctx.strokeStyle = "#cbdce9";
    ctx.lineWidth = 1;
    for (let c = 0; c < cols; c++) {
        const p1 = project(toNX(c), yFloor, -1);
        const p2 = project(toNX(c), yFloor, 1);
        ctx.beginPath();
        ctx.moveTo(p1.sx, p1.sy);
        ctx.lineTo(p2.sx, p2.sy);
        ctx.stroke();
    }
    for (let r = 0; r < rows; r++) {
        const p1 = project(-1, yFloor, toNZ(r));
        const p2 = project(1, yFloor, toNZ(r));
        ctx.beginPath();
        ctx.moveTo(p1.sx, p1.sy);
        ctx.lineTo(p2.sx, p2.sy);
        ctx.stroke();
    }

    // Back-wall horizontal Gain level lines & vertical grid lines
    ctx.strokeStyle = "#d1e1ee";
    ctx.lineWidth = 1;
    for (let c = 0; c < cols; c++) {
        const b = project(toNX(c), yFloor, backZ);
        const t = project(toNX(c), yCeil, backZ);
        ctx.beginPath();
        ctx.moveTo(b.sx, b.sy);
        ctx.lineTo(t.sx, t.sy);
        ctx.stroke();
    }
    for (let r = 0; r < rows; r++) {
        const b = project(backX, yFloor, toNZ(r));
        const t = project(backX, yCeil, toNZ(r));
        ctx.beginPath();
        ctx.moveTo(b.sx, b.sy);
        ctx.lineTo(t.sx, t.sy);
        ctx.stroke();
    }

    for (let tick = 0; tick <= 4; tick++) {
        const gVal = (maxGain * tick) / 4;
        const ny = toNY(gVal);
        const cPt = project(backX, ny, backZ);
        const xPt = project(frontX, ny, backZ);
        const zPt = project(backX, ny, frontZ);

        ctx.beginPath();
        ctx.strokeStyle = tick === 0 ? "#8aa7be" : "#cddde9";
        ctx.lineWidth = tick === 0 ? 1.5 : 1;
        ctx.moveTo(xPt.sx, xPt.sy);
        ctx.lineTo(cPt.sx, cPt.sy);
        ctx.lineTo(zPt.sx, zPt.sy);
        ctx.stroke();
    }

    // Build and depth-sort 3D surface quads (Painter's algorithm)
    const projectedPts = [];
    for (let r = 0; r < rows; r++) {
        const rowProj = [];
        for (let c = 0; c < cols; c++) {
            rowProj.push(project(toNX(c), toNY(grid[r][c]), toNZ(r)));
        }
        projectedPts.push(rowProj);
    }

    const quads = [];
    for (let r = 0; r < rows - 1; r++) {
        for (let c = 0; c < cols - 1; c++) {
            const p00 = projectedPts[r][c];
            const p10 = projectedPts[r][c + 1];
            const p11 = projectedPts[r + 1][c + 1];
            const p01 = projectedPts[r + 1][c];

            const avgGain = (grid[r][c] + grid[r][c + 1] + grid[r + 1][c + 1] + grid[r + 1][c]) / 4;
            const avgDepth = (p00.depth + p10.depth + p11.depth + p01.depth) / 4;

            const slopeX = (grid[r][c + 1] - grid[r][c]) / maxGain;
            const slopeZ = (grid[r + 1][c] - grid[r][c]) / maxGain;
            const shade = Math.max(0.78, Math.min(1.12, 0.96 + slopeX * 0.35 - slopeZ * 0.25));

            quads.push({
                pts: [p00, p10, p11, p01],
                depth: avgDepth,
                ratio: avgGain / maxGain,
                shade: shade
            });
        }
    }

    quads.sort((a, b) => b.depth - a.depth);

    quads.forEach(q => {
        ctx.beginPath();
        ctx.moveTo(q.pts[0].sx, q.pts[0].sy);
        ctx.lineTo(q.pts[1].sx, q.pts[1].sy);
        ctx.lineTo(q.pts[2].sx, q.pts[2].sy);
        ctx.lineTo(q.pts[3].sx, q.pts[3].sy);
        ctx.closePath();

        ctx.fillStyle = getGainColor(q.ratio, q.shade);
        ctx.fill();
        ctx.strokeStyle = "rgba(255, 255, 255, 0.44)";
        ctx.lineWidth = 0.85;
        ctx.stroke();
    });

    // Highlight active parameter slice curve on top of 3D surface
    const activeZ = config.activeZ;
    const zMin = zVals[0];
    const zMax = zVals[zVals.length - 1];
    const nzActive = -1 + (2 * (activeZ - zMin)) / Math.max(1, zMax - zMin);

    const activeCurvePts = xVals.map((xv, idx) => {
        const g = config.getValue(xv, activeZ);
        return {
            pt: project(toNX(idx), toNY(g) + 0.025, nzActive),
            gain: g
        };
    });

    ctx.save();
    ctx.beginPath();
    activeCurvePts.forEach((item, idx) => {
        if (idx === 0) ctx.moveTo(item.pt.sx, item.pt.sy);
        else ctx.lineTo(item.pt.sx, item.pt.sy);
    });
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 5;
    ctx.stroke();

    ctx.strokeStyle = "#ff5b00";
    ctx.lineWidth = 2.8;
    ctx.stroke();
    ctx.restore();

    // Active operating point & 3D coordinate drop-lines to axes
    const xMin = xVals[0];
    const xMax = xVals[xVals.length - 1];
    const nxActive = -1 + (2 * (config.activeX - xMin)) / Math.max(1, xMax - xMin);
    const activeGain = config.getValue(config.activeX, activeZ);
    const marker = project(nxActive, toNY(activeGain) + 0.03, nzActive);
    const floorPt = project(nxActive, yFloor, nzActive);
    const xEdgePt = project(nxActive, yFloor, frontZ);
    const zEdgePt = project(frontX, yFloor, nzActive);

    ctx.save();
    ctx.strokeStyle = "rgba(255, 91, 0, 0.72)";
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(marker.sx, marker.sy);
    ctx.lineTo(floorPt.sx, floorPt.sy);
    ctx.moveTo(floorPt.sx, floorPt.sy);
    ctx.lineTo(xEdgePt.sx, xEdgePt.sy);
    ctx.moveTo(floorPt.sx, floorPt.sy);
    ctx.lineTo(zEdgePt.sx, zEdgePt.sy);
    ctx.stroke();
    ctx.restore();

    ctx.beginPath();
    ctx.arc(marker.sx, marker.sy, 10.5, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(255, 91, 0, 0.25)";
    ctx.fill();

    ctx.beginPath();
    ctx.arc(marker.sx, marker.sy, 6, 0, Math.PI * 2);
    ctx.fillStyle = "#ff5b00";
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = "#ffffff";
    ctx.stroke();

    // ===================================
    // CRISP 3D AXES, TICKS & LABELS
    // ===================================

    // 1. Vertical Y-axis (Optical Gain in dB) along leftmost corner
    const yAxisBot = project(leftCorner.nx, yFloor, leftCorner.nz);
    const yAxisTop = project(leftCorner.nx, yCeil, leftCorner.nz);

    ctx.beginPath();
    ctx.strokeStyle = "#2b4d66";
    ctx.lineWidth = 2;
    ctx.moveTo(yAxisBot.sx, yAxisBot.sy);
    ctx.lineTo(yAxisTop.sx, yAxisTop.sy);
    ctx.stroke();

    for (let tick = 0; tick <= 4; tick++) {
        const gVal = (maxGain * tick) / 4;
        const tPt = project(leftCorner.nx, toNY(gVal), leftCorner.nz);

        ctx.beginPath();
        ctx.strokeStyle = "#2b4d66";
        ctx.lineWidth = 1.6;
        ctx.moveTo(tPt.sx - 6, tPt.sy);
        ctx.lineTo(tPt.sx, tPt.sy);
        ctx.stroke();

        ctx.fillStyle = "#26465d";
        ctx.font = "bold 11px 'Segoe UI', Arial, sans-serif";
        ctx.textAlign = "right";
        ctx.fillText(gVal.toFixed(0) + " dB", tPt.sx - 9, tPt.sy + 4);
    }

    ctx.save();
    ctx.translate(Math.max(16, yAxisBot.sx - 56), (yAxisBot.sy + yAxisTop.sy) / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillStyle = "#173c57";
    ctx.font = "bold 12.5px 'Segoe UI', Arial, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("Optical Gain (dB)", 0, 0);
    ctx.restore();

    // 2. Front X-axis line, ticks & labels
    const xStart = project(-1, yFloor, frontZ);
    const xEnd = project(1, yFloor, frontZ);
    ctx.beginPath();
    ctx.strokeStyle = "#2b4d66";
    ctx.lineWidth = 2;
    ctx.moveTo(xStart.sx, xStart.sy);
    ctx.lineTo(xEnd.sx, xEnd.sy);
    ctx.stroke();

    const xTickStep = cols > 7 ? 2 : 1;
    for (let c = 0; c < cols; c += xTickStep) {
        const nx = toNX(c);
        const pBase = project(nx, yFloor, frontZ);
        const pOut = project(nx, yFloor, frontZ * 1.11);

        ctx.beginPath();
        ctx.strokeStyle = "#2b4d66";
        ctx.lineWidth = 1.5;
        ctx.moveTo(pBase.sx, pBase.sy);
        ctx.lineTo(pOut.sx, pOut.sy);
        ctx.stroke();

        ctx.fillStyle = "#2c4c63";
        ctx.font = "bold 11px 'Segoe UI', Arial, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(String(xVals[c]), pOut.sx, pOut.sy + 12);
    }

    const xTitlePos = project(0, yFloor, frontZ * 1.32);
    ctx.fillStyle = "#173c57";
    ctx.font = "bold 12.5px 'Segoe UI', Arial, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(config.xAxisTitle, xTitlePos.sx, Math.min(height - 10, xTitlePos.sy + 14));

    // 3. Front Z-axis line, ticks & labels
    const zStart = project(frontX, yFloor, -1);
    const zEnd = project(frontX, yFloor, 1);
    ctx.beginPath();
    ctx.strokeStyle = "#2b4d66";
    ctx.lineWidth = 2;
    ctx.moveTo(zStart.sx, zStart.sy);
    ctx.lineTo(zEnd.sx, zEnd.sy);
    ctx.stroke();

    for (let r = 0; r < rows; r++) {
        const nz = toNZ(r);
        const pBase = project(frontX, yFloor, nz);
        const pOut = project(frontX * 1.11, yFloor, nz);

        ctx.beginPath();
        ctx.strokeStyle = "#2b4d66";
        ctx.lineWidth = 1.5;
        ctx.moveTo(pBase.sx, pBase.sy);
        ctx.lineTo(pOut.sx, pOut.sy);
        ctx.stroke();

        ctx.fillStyle = "#2c4c63";
        ctx.font = "bold 11px 'Segoe UI', Arial, sans-serif";
        ctx.textAlign = pOut.sx >= pBase.sx ? "left" : "right";
        ctx.fillText(String(zVals[r]), pOut.sx + (pOut.sx >= pBase.sx ? 4 : -4), pOut.sy + 6);
    }

    const zTitlePos = project(frontX * 1.33, yFloor, 0);
    ctx.fillStyle = "#173c57";
    ctx.font = "bold 12.5px 'Segoe UI', Arial, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(
        config.zAxisTitle,
        Math.max(85, Math.min(width - 85, zTitlePos.sx)),
        Math.min(height - 10, zTitlePos.sy + 16)
    );

    // Floating current-point readout pill
    const badgeText = "Current: " + activeGain.toFixed(2) + " dB";
    ctx.font = "bold 12px 'Segoe UI', Arial, sans-serif";
    const badgeW = ctx.measureText(badgeText).width + 18;
    const badgeX = Math.max(14, Math.min(width - badgeW - 14, marker.sx - badgeW / 2));
    const badgeY = Math.max(40, marker.sy - 34);

    ctx.fillStyle = "rgba(20, 48, 72, 0.92)";
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(badgeX, badgeY, badgeW, 24, 6);
    else ctx.rect(badgeX, badgeY, badgeW, 24);
    ctx.fill();

    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.fillText(badgeText, badgeX + badgeW / 2, badgeY + 16);

    // Top-left active parameters summary
    if (config.subtitle) {
        ctx.fillStyle = "#234863";
        ctx.font = "600 12px 'Segoe UI', Arial, sans-serif";
        ctx.textAlign = "left";
        ctx.fillText(config.subtitle, 18, 22);
    }

    // Color scale legend (top-right)
    const legW = 120;
    const legH = 10;
    const legX = width - legW - 20;
    const legY = 16;
    const legGrad = ctx.createLinearGradient(legX, 0, legX + legW, 0);
    legGrad.addColorStop(0, getGainColor(0));
    legGrad.addColorStop(0.5, getGainColor(0.5));
    legGrad.addColorStop(1, getGainColor(1));

    ctx.fillStyle = legGrad;
    ctx.fillRect(legX, legY, legW, legH);
    ctx.strokeStyle = "#9ab6ca";
    ctx.strokeRect(legX, legY, legW, legH);

    ctx.fillStyle = "#486173";
    ctx.font = "11px 'Segoe UI', Arial, sans-serif";
    ctx.textAlign = "left";
    ctx.fillText("0 dB", legX, legY + 23);
    ctx.textAlign = "center";
    ctx.fillText("Gain", legX + legW / 2, legY + 23);
    ctx.textAlign = "right";
    ctx.fillText(maxGain + " dB", legX + legW, legY + 23);
}

// ===================================
// GRAPH 1: GAIN VS PUMP POWER
// ===================================

function drawPumpGraph() {

    const pumps = [20, 40, 60, 80, 100, 120, 140, 160, 180, 200];

    const pin = Number(inputPower.value);
    const pump = Number(pumpPower.value);
    const length = Number(fiberLength.value);
    const wave = Number(wavelength.value);
    const subtitle = "Pin: " + pin + " dBm  |  Length: " + length + " m  |  λ: " + wave + " nm";

    if (graphMode === "3d") {
        draw3DSurfaceGraph({
            canvasId: "pumpGraph",
            xValues: pumps,
            zValues: [5, 10, 15, 20, 25, 30],
            activeX: pump,
            activeZ: length,
            xAxisTitle: "Pump Power (mW)",
            zAxisTitle: "Fiber Length (m)",
            subtitle: "Pin: " + pin + " dBm  |  λ: " + wave + " nm  |  Active: " + pump + " mW, " + length + " m",
            getValue: (p, l) => calculateGain(pin, p, l, wave)
        });
        return;
    }

    const gains = pumps.map(p => calculateGain(pin, p, length, wave));
    let nearestIdx = 0;
    let minDiff = Infinity;
    pumps.forEach((p, idx) => {
        const diff = Math.abs(p - pump);
        if (diff < minDiff) {
            minDiff = diff;
            nearestIdx = idx;
        }
    });

    drawGraph(
        "pumpGraph",
        pumps.map(String),
        gains,
        "Pump Power (mW)",
        nearestIdx,
        subtitle
    );
}


// ===================================
// GRAPH 2: GAIN VS FIBER LENGTH
// ===================================

function drawLengthGraph() {

    const lengths = [2, 4, 6, 8, 10, 12, 15, 18, 20, 25, 30];

    const pin = Number(inputPower.value);
    const pump = Number(pumpPower.value);
    const length = Number(fiberLength.value);
    const wave = Number(wavelength.value);
    const subtitle = "Pin: " + pin + " dBm  |  Pump: " + pump + " mW  |  λ: " + wave + " nm";

    if (graphMode === "3d") {
        draw3DSurfaceGraph({
            canvasId: "lengthGraph",
            xValues: lengths,
            zValues: [40, 80, 120, 160, 200],
            activeX: length,
            activeZ: pump,
            xAxisTitle: "Fiber Length (m)",
            zAxisTitle: "Pump Power (mW)",
            subtitle: "Pin: " + pin + " dBm  |  λ: " + wave + " nm  |  Active: " + length + " m, " + pump + " mW",
            getValue: (l, p) => calculateGain(pin, p, l, wave)
        });
        return;
    }

    const gains = lengths.map(l => calculateGain(pin, pump, l, wave));
    let nearestIdx = 0;
    let minDiff = Infinity;
    lengths.forEach((l, idx) => {
        const diff = Math.abs(l - length);
        if (diff < minDiff) {
            minDiff = diff;
            nearestIdx = idx;
        }
    });

    drawGraph(
        "lengthGraph",
        lengths.map(String),
        gains,
        "Fiber Length (m)",
        nearestIdx,
        subtitle
    );
}


// Update graphs using current parameters
function updatePerformanceGraphs() {
    drawPumpGraph();
    drawLengthGraph();
}

// ===================================
// INTERACTIVE GRAPH CONTROLS (2D HOVER & 3D ROTATE)
// ===================================

function attachGraphInteractions(canvasId, redrawFn) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;

    let dragging = false;
    let lastX = 0;
    let lastY = 0;

    function getCanvasCoords(clientX, clientY) {
        const rect = canvas.getBoundingClientRect();
        return {
            x: ((clientX - rect.left) / rect.width) * canvas.width,
            y: ((clientY - rect.top) / rect.height) * canvas.height
        };
    }

    canvas.addEventListener("pointerdown", function (e) {
        if (graphMode !== "3d") return;
        dragging = true;
        lastX = e.clientX;
        lastY = e.clientY;
        if (canvas.setPointerCapture) {
            canvas.setPointerCapture(e.pointerId);
        }
    });

    canvas.addEventListener("pointermove", function (e) {
        if (graphMode === "3d") {
            if (!dragging) return;
            const dx = e.clientX - lastX;
            const dy = e.clientY - lastY;
            lastX = e.clientX;
            lastY = e.clientY;

            const view = graph3DView[canvasId];
            view.yaw += dx * 0.009;
            view.pitch = Math.max(0.12, Math.min(1.25, view.pitch + dy * 0.008));
            redrawFn();
            return;
        }

        const rendered = graphRendered2D[canvasId];
        if (!rendered || !rendered.coords.length) return;

        const pos = getCanvasCoords(e.clientX, e.clientY);
        let bestIdx = -1;
        let bestDist = 36;

        rendered.coords.forEach((pt, idx) => {
            const dist = Math.hypot(pt.x - pos.x, pt.y - pos.y);
            if (dist < bestDist) {
                bestDist = dist;
                bestIdx = idx;
            }
        });

        if (graphHoverIndex[canvasId] !== bestIdx) {
            graphHoverIndex[canvasId] = bestIdx;
            redrawFn();
        }
    });

    function endDrag() {
        dragging = false;
    }

    canvas.addEventListener("pointerup", endDrag);
    canvas.addEventListener("pointercancel", endDrag);
    canvas.addEventListener("pointerleave", function () {
        dragging = false;
        if (graphMode === "2d" && graphHoverIndex[canvasId] !== -1) {
            graphHoverIndex[canvasId] = -1;
            redrawFn();
        }
    });
}

attachGraphInteractions("pumpGraph", drawPumpGraph);
attachGraphInteractions("lengthGraph", drawLengthGraph);


// ===================================
// DOWNLOAD OBSERVATIONS AS CSV
// ===================================

function downloadCSV() {

    if (observations.length === 0) {
        alert("Please run the simulation at least once!");
        return;
    }

    let csv = "S.No.,Input Power (dBm),Pump Power (mW),Fiber Length (m),Gain (dB),Output Power (dBm)\n";

    observations.forEach((item, index) => {

        csv += [
            index + 1,
            item.input,
            item.pump,
            item.length,
            item.gain.toFixed(2),
            item.output.toFixed(2)
        ].join(",") + "\n";

    });

    const blob = new Blob([csv], {
        type: "text/csv"
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = "EDFA_Experimental_Results.csv";

    link.click();

    URL.revokeObjectURL(url);
}


// ===================================
// CLEAR OBSERVATIONS
// ===================================

function clearObservations() {

    observations = [];

    updateObservationTable();

}


// ===================================
// UPDATE EXISTING SIMULATION
// ===================================

// Wrap the existing simulation function so every
// run also records the experiment and updates graphs.

const originalRunSimulation = runSimulation;

runSimulation = function () {

    originalRunSimulation();

    const pin = Number(inputPower.value);
    const pump = Number(pumpPower.value);
    const length = Number(fiberLength.value);
    const wave = Number(wavelength.value);

    const gain = calculateGain(pin, pump, length, wave);

    saveObservation(pin, pump, length, gain);

    updatePerformanceGraphs();
};


// Draw initial graphs when the page loads
updatePerformanceGraphs();

// ===================================
// EXPERIMENT MENU SECTION NAVIGATION
// ===================================

const menuLinks = document.querySelectorAll('.sidebar a[href^="#"]');
const experimentSections = document.querySelectorAll('main.content > section[id]');

/**
 * Show only the selected experiment section and highlight its menu link.
 */
function showSection(sectionId) {
    const validIds = Array.from(experimentSections, section => section.id);
    const activeId = validIds.includes(sectionId) ? sectionId : "aim";

    experimentSections.forEach(section => {
        section.classList.toggle("active", section.id === activeId);
    });

    menuLinks.forEach(link => {
        const targetId = link.getAttribute("href").slice(1);
        link.classList.toggle("active", targetId === activeId);
    });

    if (activeId === "simulation") {
        updatePerformanceGraphs();
    }
}

const contentArea = document.querySelector(".content");

menuLinks.forEach(link => {
    link.addEventListener("click", function (event) {
        event.preventDefault();
        const targetId = this.getAttribute("href").slice(1);
        showSection(targetId);
        history.replaceState(null, "", "#" + targetId);
        sidebar.classList.remove("active");
        if (contentArea) {
            contentArea.scrollTo({ top: 0, behavior: "smooth" });
        }
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
});

window.addEventListener("hashchange", function () {
    const hashId = window.location.hash.slice(1);
    showSection(hashId);
});

showSection(window.location.hash.slice(1));


