// Periodic Table Data - All elements suitable for Class 9-10
const elements = [
    { number: 1, symbol: 'H', name: 'Hydrogen', mass: '1.008', category: 'nonmetal', group: 1, period: 1, config: '1s¹', state: 'Gas', description: 'The lightest and most abundant element in the universe. Essential for life and water formation.', funFact: 'A single hydrogen atom can power stars through nuclear fusion!' },
    { number: 2, symbol: 'He', name: 'Helium', mass: '4.003', category: 'noble-gas', group: 18, period: 1, config: '1s²', state: 'Gas', description: 'A colorless, odorless, inert gas. Second most abundant element in the universe.', funFact: 'Helium makes your voice sound funny because it changes the speed of sound!' },
    { number: 3, symbol: 'Li', name: 'Lithium', mass: '6.941', category: 'alkali-metal', group: 1, period: 2, config: '2,1', state: 'Solid', description: 'A soft, silvery-white alkali metal. Used in rechargeable batteries.', funFact: 'Lithium is the lightest metal and can float on water!' },
    { number: 4, symbol: 'Be', name: 'Beryllium', mass: '9.012', category: 'alkaline-earth', group: 2, period: 2, config: '2,2', state: 'Solid', description: 'A lightweight, strong metal used in aerospace applications.', funFact: 'Beryllium is 6 times stronger than steel but much lighter!' },
    { number: 5, symbol: 'B', name: 'Boron', mass: '10.811', category: 'metalloid', group: 13, period: 2, config: '2,3', state: 'Solid', description: 'A metalloid used in fiberglass and as a semiconductor.', funFact: 'Boron compounds give fireworks a green color!' },
    { number: 6, symbol: 'C', name: 'Carbon', mass: '12.011', category: 'nonmetal', group: 14, period: 2, config: '2,4', state: 'Solid', description: 'The basis of all known life. Forms millions of compounds.', funFact: 'Carbon can form diamonds (hardest natural substance) and graphite (very soft)!' },
    { number: 7, symbol: 'N', name: 'Nitrogen', mass: '14.007', category: 'nonmetal', group: 15, period: 2, config: '2,5', state: 'Gas', description: 'Makes up 78% of Earth\'s atmosphere. Essential for proteins and DNA.', funFact: 'Liquid nitrogen is so cold (-196°C) it can freeze almost anything instantly!' },
    { number: 8, symbol: 'O', name: 'Oxygen', mass: '15.999', category: 'nonmetal', group: 16, period: 2, config: '2,6', state: 'Gas', description: 'Essential for respiration. Makes up 21% of Earth\'s atmosphere.', funFact: 'Without oxygen, iron wouldn\'t rust and fires couldn\'t burn!' },
    { number: 9, symbol: 'F', name: 'Fluorine', mass: '18.998', category: 'halogen', group: 17, period: 2, config: '2,7', state: 'Gas', description: 'The most reactive and electronegative element. Used in toothpaste.', funFact: 'Fluorine is so reactive it can make water burn!' },
    { number: 10, symbol: 'Ne', name: 'Neon', mass: '20.180', category: 'noble-gas', group: 18, period: 2, config: '2,8', state: 'Gas', description: 'An inert gas that glows red-orange in electric fields. Used in neon signs.', funFact: 'Neon lights were invented in 1910 and became instantly popular for advertising!' },
    { number: 11, symbol: 'Na', name: 'Sodium', mass: '22.990', category: 'alkali-metal', group: 1, period: 3, config: '2,8,1', state: 'Solid', description: 'A soft, silvery metal that reacts violently with water. Essential for nerve function.', funFact: 'Sodium is so reactive it\'s stored under oil to prevent contact with air!' },
    { number: 12, symbol: 'Mg', name: 'Magnesium', mass: '24.305', category: 'alkaline-earth', group: 2, period: 3, config: '2,8,2', state: 'Solid', description: 'A lightweight, strong metal. Essential for chlorophyll in plants.', funFact: 'Magnesium burns with a brilliant white light used in fireworks and flares!' },
    { number: 13, symbol: 'Al', name: 'Aluminium', mass: '26.982', category: 'post-transition', group: 13, period: 3, config: '2,8,3', state: 'Solid', description: 'A lightweight, corrosion-resistant metal. Most abundant metal in Earth\'s crust.', funFact: 'Aluminum was once more valuable than gold because it was so hard to extract!' },
    { number: 14, symbol: 'Si', name: 'Silicon', mass: '28.086', category: 'metalloid', group: 14, period: 3, config: '2,8,4', state: 'Solid', description: 'A metalloid essential for computer chips and solar panels.', funFact: 'Silicon Valley got its name from this element used in computer chips!' },
    { number: 15, symbol: 'P', name: 'Phosphorus', mass: '30.974', category: 'nonmetal', group: 15, period: 3, config: '2,8,5', state: 'Solid', description: 'Essential for DNA, bones, and teeth. Exists in several forms.', funFact: 'White phosphorus glows in the dark and can spontaneously ignite!' },
    { number: 16, symbol: 'S', name: 'Sulfur', mass: '32.065', category: 'nonmetal', group: 16, period: 3, config: '2,8,6', state: 'Solid', description: 'A yellow solid essential for proteins. Found in volcanic areas.', funFact: 'Sulfur gives rotten eggs their distinctive smell!' },
    { number: 17, symbol: 'Cl', name: 'Chlorine', mass: '35.453', category: 'halogen', group: 17, period: 3, config: '2,8,7', state: 'Gas', description: 'A toxic yellow-green gas. Used for water purification and in salt.', funFact: 'Chlorine was used as a chemical weapon in World War I!' },
    { number: 18, symbol: 'Ar', name: 'Argon', mass: '39.948', category: 'noble-gas', group: 18, period: 3, config: '2,8,8', state: 'Gas', description: 'An inert gas making up 1% of Earth\'s atmosphere. Used in light bulbs.', funFact: 'Argon prevents light bulb filaments from burning out too quickly!' },
    { number: 19, symbol: 'K', name: 'Potassium', mass: '39.098', category: 'alkali-metal', group: 1, period: 4, config: '2,8,8,1', state: 'Solid', description: 'A soft, silvery metal. Essential for nerve and muscle function.', funFact: 'Potassium is so reactive it must be stored in oil, and it floats on water!' },
    { number: 20, symbol: 'Ca', name: 'Calcium', mass: '40.078', category: 'alkaline-earth', group: 2, period: 4, config: '2,8,8,2', state: 'Solid', description: 'Essential for strong bones and teeth. Found in limestone and chalk.', funFact: 'Your body contains about 1 kg of calcium, mostly in bones!' },
];

// Category colors
const categoryColors = {
    'alkali-metal': '#ff6b6b',
    'alkaline-earth': '#feca57',
    'transition-metal': '#48dbfb',
    'metalloid': '#1dd1a1',
    'nonmetal': '#54a0ff',
    'halogen': '#ff9ff3',
    'noble-gas': '#a29bfe',
    'post-transition': '#00d2d3'
};

// Generate Element Cards
function generateElementCards() {
    const grid = document.getElementById('elementsGrid');
    
    elements.forEach((element, index) => {
        const card = document.createElement('div');
        card.className = 'element-card';
        card.style.borderLeftColor = categoryColors[element.category];
        card.style.animation = `fadeIn 0.5s ease-out ${index * 0.05}s both`;
        
        card.innerHTML = `
            <div class="element-header">
                <div class="element-symbol-box ${element.category}">
                    ${element.symbol}
                </div>
                <div class="element-title">
                    <div class="element-number">Atomic Number: ${element.number}</div>
                    <div class="element-name">${element.name}</div>
                    <div class="element-category">${element.category.replace('-', ' ')}</div>
                </div>
            </div>
            
            <div class="element-details">
                <div class="detail-item">
                    <span class="detail-label">Atomic Mass</span>
                    <span class="detail-value">${element.mass} u</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">State</span>
                    <span class="detail-value">${element.state}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Group</span>
                    <span class="detail-value">${element.group}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Period</span>
                    <span class="detail-value">${element.period}</span>
                </div>
                <div class="detail-item" style="grid-column: 1 / -1;">
                    <span class="detail-label">Electron Configuration</span>
                    <span class="detail-value">${element.config}</span>
                </div>
            </div>
            
            <div class="element-description">${element.description}</div>
            
            <div class="element-funfact">${element.funFact}</div>
        `;
        
        grid.appendChild(card);
    });
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    generateElementCards();
});
