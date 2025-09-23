// interview_happy_path.cy.js
// E2E happy path: create role/interview, upload sample video, submit responses, view report

describe('AI Interview Happy Path', () => {
  it('should create a role and interview, simulate candidate recording/upload, submit responses, and view report', () => {
    // Visit role creation page
    cy.visit('/role-create');
    cy.get('[aria-label="Role Title"]').type('Software Engineer');
    cy.get('[aria-label="Role Description"]').type('Develop and maintain web applications.');
    cy.get('[aria-label="Generate Interview"]').click();

    // Wait for interview questions to load
    cy.contains('Introduction').should('exist');
    cy.contains('Question 1').should('exist');

    // Simulate candidate flow for each question
    for (let i = 1; i <= 6; i++) {
      cy.contains(`Question ${i}`).should('exist');
      // Simulate video upload (skip actual recording)
      cy.get('[aria-label="Upload Video"]').attachFile('sample.webm');
      cy.get('[aria-label="Submit Response"]').click();
      // Wait for transcript to appear
      cy.contains('Transcript').should('exist');
      // Go to next question if not last
      if (i < 6) {
        cy.get('[aria-label="Next Question"]').click();
      }
    }

    // Final submit triggers analysis
    cy.get('[aria-label="Submit Interview"]').click();
    cy.contains('Analysis Complete').should('exist');

    // View recruiter report
    cy.visit('/recruiter-list');
    cy.contains('Software Engineer').click();
    cy.contains('Candidate Report').should('exist');
    cy.contains('Download Report').should('exist');
  });
});
