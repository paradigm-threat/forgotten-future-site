import React from 'react';
import { InfoCard } from '../InfoCard';

describe('InfoCard Component', () => {
    it('renders title and description', () => {
        cy.mount(
            <InfoCard
                title="Test Title"
                description={<p>Test Description</p>}
                imageSrc="/test-image.png"
                imageAlt="Test Alt"
            />
        );
        cy.get('h3').should('contain', 'Test Title');
        cy.get('p').should('contain', 'Test Description');
        cy.get('img').should('have.attr', 'alt', 'Test Alt');
    });

    it('renders subtitle when provided', () => {
        cy.mount(
            <InfoCard
                title="Test Title"
                subtitle="Test Subtitle"
                description={<p>Test Description</p>}
                imageSrc="/test-image.png"
                imageAlt="Test Alt"
            />
        );
        cy.get('p').should('contain', 'Test Subtitle');
    });

    it('handles click events', () => {
        const onClick = cy.stub().as('onClick');
        cy.mount(
            <InfoCard
                title="Test Title"
                description={<p>Test Description</p>}
                imageSrc="/test-image.png"
                imageAlt="Test Alt"
                onClick={onClick}
            />
        );
        cy.findByRole('button', { name: 'View artwork for Test Title' }).focus().click();
        cy.get('@onClick').should('have.been.called');
    });

    it('mounts only the cover image for an artwork collection', () => {
        cy.mount(
            <InfoCard
                title="Test Title"
                description={<p>Test Description</p>}
                slideshowImages={[
                    { src: '/cover.png', alt: 'Cover art' },
                    { src: '/alternate.png', alt: 'Alternate art' },
                ]}
            />
        );
        cy.get('img').should('have.length', 1).and('have.attr', 'alt', 'Cover art');
    });

    it('applies horizontal layout', () => {
        cy.mount(
            <InfoCard
                title="Test Title"
                description={<p>Test Description</p>}
                imageSrc="/test-image.png"
                imageAlt="Test Alt"
                layout="horizontal"
            />
        );
        cy.get('.md\\:flex-row').should('exist');
    });
});
