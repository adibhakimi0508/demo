'use strict';

document.addEventListener('DOMContentLoaded', () => {
    const greeting = document.getElementById('greeting');
    const toggleBtn = document.getElementById('toggle-btn');

    if (!greeting || !toggleBtn) return;

    let isToggled = false;

    toggleBtn.addEventListener('click', () => {
        isToggled = !isToggled;
        greeting.textContent = isToggled ? 'Hi there!' : 'Hello, World!';
        toggleBtn.textContent = isToggled ? 'Reset' : 'Say Hi Back';
        greeting.classList.toggle('active', isToggled);
    });
});