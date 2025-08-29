import { Locators } from '../page/locators';

export const getIframeBody = () => {
  return cy
    .get('iframe')
    .its('0.contentDocument.body')
    .should('not.be.empty')
    .then(cy.wrap);
};

export const verifyAndVisitLinkInIframe = (expectedText: string) => {
  getIframeBody().find('h1').should('contain.text', expectedText);

  getIframeBody()
    .find('p a')
    .invoke('attr', 'href')
    .then((href) => {
      cy.visit(href);
    });
};

export const entryPostDescInIframe = (postDesc) => {
  return cy
    .get('iframe')
    .its('0.contentDocument.body')
    .should('not.be.empty')
    .then(cy.wrap)
    .find('p')
    .type(postDesc);
};

export const getPostByPostTitle = (postTitle) => {
  return cy.get(Locators.listingPage.rowsInList).each(($row) => {
    if ($row.text().includes(postTitle)) {
      cy.wrap($row).find(Locators.listingPage.exposeButton).click();
    }
  });
};
