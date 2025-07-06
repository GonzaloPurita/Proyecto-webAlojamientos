describe('template spec', () => {
  it('passes', () => {
  cy.viewport(1280, 720)

  cy.visit('http://localhost:3001')

  cy.get('.filtered-search-locationBox input')
    .should('exist')
    .clear()
    .type('Bariloche', { delay: 100 })
  
  cy.wait(2000)

  cy.get('[class*="ResultsList"]')
    .should('be.visible')

  cy.wait(2000)

  cy.get('[class*="ResultsList"] > :first-child')
    .click()
    
  cy.wait(2000)

  cy.get('.filtered-search-element .ant-picker-input input') 
    .first()
    .click()
  
  cy.wait(2000)

  cy.get('.ant-picker-cell')
    .contains('15')          
    .click()

  cy.wait(2000)
  
  cy.get('.ant-picker-cell')
    .contains('20')          
    .click()

  cy.wait(2000)

  cy.get('input[placeholder="Huéspedes"]')
    .clear()
    .type('2')
    
  cy.wait(2000)

  cy.get('.filtered-search-button')
    .click()
    
  cy.wait(2000)

  cy.get('.search-results-quantity', { timeout: 3000 })
    .should('contain', '3 alojamientos encontrados...') // comparamos con el texto que hacemos en la pagina, 
                                                        // que es lo mismo que contar la cant de alojamientos
  cy.wait(2000)

  cy.get('.accommodation-item')
    .first()
    .find('button')
    .click()
    
  cy.wait(2000)

  cy.get('.accommodation-name', { timeout: 3000 })
    .should('contain', 'Cabaña del Bosque')
      
  })
})