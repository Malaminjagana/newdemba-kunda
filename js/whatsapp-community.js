(function () {
    'use strict';

    const grid = document.querySelector('[data-whatsapp-family-grid]');
    if (!grid) {
        throw new Error('WhatsApp family group grid was not found.');
    }

    const familyRecords = museumCollections.families.records;
    if (familyRecords.length !== 83) {
        throw new Error('Expected 83 family records for WhatsApp groups; found ' + familyRecords.length + '.');
    }
    if (new Set(familyRecords.map(function (family) { return family.id; })).size !== familyRecords.length) {
        throw new Error('Family record IDs must be unique to create WhatsApp group cards.');
    }

    const invitationUrls = new Map(familyRecords.map(function (family) {
        return [family.id, '#'];
    }));
    // Add per-family URL overrides here as verified invitations become available.

    familyRecords.forEach(function (family) {
        const card = document.createElement('a');
        card.className = 'whatsapp-group-card';
        card.dataset.familyId = family.id;
        card.href = invitationUrls.get(family.id);
        card.target = '_blank';
        card.rel = 'noopener noreferrer';
        card.setAttribute('aria-label', 'Join ' + family.name + ' on WhatsApp');

        const icon = document.createElement('span');
        icon.className = 'whatsapp-group-icon';
        icon.setAttribute('aria-hidden', 'true');
        const whatsappIcon = document.createElement('i');
        whatsappIcon.className = 'fab fa-whatsapp';
        icon.appendChild(whatsappIcon);

        const info = document.createElement('span');
        info.className = 'whatsapp-group-info';
        const name = document.createElement('h3');
        name.textContent = family.name;
        const action = document.createElement('span');
        action.textContent = 'Join WhatsApp Group';
        info.append(name, action);

        const arrow = document.createElement('span');
        arrow.className = 'whatsapp-group-arrow';
        arrow.setAttribute('aria-hidden', 'true');
        const arrowIcon = document.createElement('i');
        arrowIcon.className = 'fas fa-arrow-right';
        arrow.appendChild(arrowIcon);

        card.append(icon, info, arrow);
        grid.appendChild(card);
    });
}());
