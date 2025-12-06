// Team Members Data Structure (4+ properties each)
const teamMembers = [
    {
        id: 1,
        name: "Katrīna Kozloviča",
        age: 20,
        gender: "Female",
        hobby: "Patīk sportot",
        role: "Frontend Developer",
        experience: "2 years"
    },
    {
        id: 2,
        name: "Nikola Kovaļova",
        age: 20,
        gender: "Female",
        hobby: "Patīk dejot",
        role: "UI/UX Designer",
        experience: "1.5 years"
    },
    {
        id: 3,
        name: "Artūrs Kiškelis",
        age: 21,
        gender: "Male",
        hobby: "Patīk mašīnas",
        role: "Backend Developer",
        experience: "3 years"
    }
];

// Cocktail Components Data (Example 1)
const margaritaData = {
    labels: ["Tequila", "Triple Sec", "Fresh Lime Juice", "Simple Syrup", "Salt Rim"],
    datasets: [{
        label: "Margarita Recipe Components (%)",
        data: [40, 20, 25, 10, 5],
        backgroundColor: [
            "rgba(230, 104, 125, 0.8)",
            "rgba(227, 99, 120, 0.8)",
            "rgba(200, 70, 100, 0.8)",
            "rgba(255, 150, 130, 0.8)",
            "rgba(180, 50, 80, 0.8)"
        ],
        borderColor: [
            "rgba(230, 104, 125, 1)",
            "rgba(227, 99, 120, 1)",
            "rgba(200, 70, 100, 1)",
            "rgba(255, 150, 130, 1)",
            "rgba(180, 50, 80, 1)"
        ],
        borderWidth: 2
    }]
};

// Cocktail Popularity Data (Example 2)
const cocktailPopularityData = {
    labels: ["Margarita", "Mojito", "Piña Colada"],
    datasets: [{
        label: "Cocktail Popularity in Latvia (Rating: 1-10)",
        data: [8.5, 9.2, 7.8],
        backgroundColor: [
            "rgba(230, 104, 125, 0.8)",
            "rgba(227, 99, 120, 0.8)",
            "rgba(200, 70, 100, 0.8)"
        ],
        borderColor: [
            "rgba(230, 104, 125, 1)",
            "rgba(227, 99, 120, 1)",
            "rgba(200, 70, 100, 1)"
        ],
        borderWidth: 2
    }]
};

// Initialize when page loads
document.addEventListener('DOMContentLoaded', function() {
    initCharts();
    displayTeamInfo();
});

// Initialize Charts
function initCharts() {
    // First Chart - Margarita Components (Doughnut Chart)
    const ctx1 = document.getElementById('margaritaChart');
    if (ctx1) {
        new Chart(ctx1, {
            type: 'doughnut',
            data: margaritaData,
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        position: 'bottom'
                    },
                    title: {
                        display: true,
                        text: 'Margarita Recipe Components Distribution'
                    }
                }
            }
        });
    }

    // Second Chart - Cocktail Popularity (Bar Chart)
    const ctx2 = document.getElementById('cocktailPopularityChart');
    if (ctx2) {
        new Chart(ctx2, {
            type: 'bar',
            data: cocktailPopularityData,
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        display: true,
                        position: 'top'
                    },
                    title: {
                        display: true,
                        text: 'Summer Cocktails Popularity Rating'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 10
                    }
                }
            }
        });
    }
}

// Display Team Information
function displayTeamInfo() {
    console.log("Team Members Information:");
    console.log("========================");
    
    teamMembers.forEach(member => {
        console.log(`Name: ${member.name}`);
        console.log(`Age: ${member.age}`);
        console.log(`Gender: ${member.gender}`);
        console.log(`Hobby: ${member.hobby}`);
        console.log(`Role: ${member.role}`);
        console.log(`Experience: ${member.experience}`);
        console.log("---");
    });
}
