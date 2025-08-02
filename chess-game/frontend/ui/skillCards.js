const renderSkillCards = (cards) => {
    const skillContainer = document.getElementById('skill-cards');
    skillContainer.innerHTML = '';
    cards.forEach((card) => {
        const cardElement = document.createElement('div');
        cardElement.className = 'skill-card';
        cardElement.innerText = card.name;
        skillContainer.appendChild(cardElement);
    });
};

export { renderSkillCards };
