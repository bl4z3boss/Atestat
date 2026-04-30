const container = document.getElementById("quiz-container");
const showResultBtn = document.getElementById("showResultBtn");

let scores = {nevrotic:5, deschis:5, extravagant:5, agreabil:5, constient:5};
    
questions.forEach((q, index) => {
    const card = document.createElement("div");
    card.className = "question-card";

    const h3 = document.createElement("h3");
    h3.textContent = `Întrebarea ${index+1}: ${q.question}`;
    card.appendChild(h3);

    const row = document.createElement("div");
    row.className = "approval-row";

    const labelLeft = document.createElement("span");
    labelLeft.className = "label-left";
    labelLeft.textContent = "Aprob";

    const labelRight = document.createElement("span");
    labelRight.className = "label-right";
    labelRight.textContent = "Dezaprob";

    const bulinesDiv = document.createElement("div");
    bulinesDiv.className = "bulines";

    const options = [
        {class:"very-green", value:10},
        {class:"light-green", value:8},
        {class:"neutral", value:5},
        {class:"light-red", value:3},
        {class:"very-red", value:1}
    ];

    options.forEach(opt => {
        const dot = document.createElement("div");
        dot.className = "dot " + opt.class;
        dot.dataset.value = opt.value;

        dot.addEventListener("click", () => {
            bulinesDiv.querySelectorAll(".dot").forEach(d => d.classList.remove("selected"));
            dot.classList.add("selected");
            card.dataset.score = opt.value;
            card.dataset.type = q.type;
        });

        bulinesDiv.appendChild(dot);
    });

    row.appendChild(labelLeft);
    row.appendChild(bulinesDiv);
    row.appendChild(labelRight);

    card.appendChild(row);
    container.appendChild(card);
});

function showGraph() {
    scores = {nevrotic:5, deschis:5, extravagant:5, agreabil:5, constient:5};

    const questionCards = document.querySelectorAll('.question-card');
    questionCards.forEach(card => {
        const type = card.dataset.type;
        const value = parseInt(card.dataset.score || 0);
        if(type) scores[type] += value;
    });

    const ctx = document.getElementById('resultChart').getContext('2d');
    new Chart(ctx, {
        type: 'pie',
        data: {
            labels: ['Nevrotic', 'Deschis', 'Extravagant', 'Agreabil', 'Conștient'],
            datasets: [{
                label: 'Punctaj',
                data: [scores.nevrotic, scores.deschis, scores.extravagant, scores.agreabil, scores.constient],
                backgroundColor: ['#0f0','#36a2eb','#ffcd56','#f00', '#800080'],
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: { beginAtZero: true, stepSize: 1 }
            }
        }
    });
}

showResultBtn.onclick = showGraph;