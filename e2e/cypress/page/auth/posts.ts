/// <reference types="cypress" />

import { Locators } from '../locators';
import { entryPostDescInIframe } from '../../lib/utils';
export default class Posts {
  addPostAsDraft(postTitle, postDescription) {
    cy.get(Locators.postsModule.addPostButton).contains('Add').click();
    cy.get(Locators.header.pageHeaderOnAddPostPage).contains('Add Post');
    cy.get(Locators.inputs.titleField).type(postTitle);
    entryPostDescInIframe(postDescription);
    cy.get(Locators.postsModule.draftPostButton).click();
    cy.wait(2000);
  }

  verifyTitle(postTitle) {
    cy.get(Locators.listingPage.rowsInList).then(($rows) => {
      const matchingRow = $rows.filter((_index, row) => row.innerText.includes(postTitle));

      if (matchingRow.length > 0) {
        cy.wrap(matchingRow).each(($row) => {
          cy.wrap($row).find(Locators.postsModule.postStatus).should('contain', 'Draft');
        });
      } else {
        cy.get(Locators.inputs.searchField).type(postTitle);
        cy.wait(2000);
        cy.get(Locators.listingPage.rowsInList).should('contain', postTitle);
        cy.get(Locators.listingPage.rowsInList).contains(postTitle).should('be.visible');
      }
    });
  }

  clickExposeButton(postTitle) {
    let postTitleFound = false;

    cy.get(Locators.listingPage.rowsInList)
      .each(($row) => {
        if ($row.text().includes(postTitle)) {
          cy.wrap($row).find(Locators.listingPage.exposeButton).click();
          postTitleFound = true;
        }
      })
      .then(() => {
        if (!postTitleFound) {
          cy.get(Locators.inputs.searchField).type(postTitle);
          cy.wait(2000);
          cy.get(Locators.listingPage.rowsInList).should('contain', postTitle);
          cy.get(Locators.listingPage.rowGroup).find(Locators.listingPage.exposeButton).click();
        }
      });
  }

  editPost(editPostTitle, editPostDesc) {
    cy.get(Locators.listingPage.optionsOnExposeModal).contains('Edit').click();
    cy.get(Locators.inputs.titleField).clear().type(editPostTitle);
    entryPostDescInIframe(editPostDesc);
    cy.get(Locators.postsModule.draftPostButton).click();
  }

  publishPost(editPostTitle) {
    cy.get(Locators.listingPage.optionsOnExposeModal).contains('Published').click();
    cy.wait(2000);
    cy.get(Locators.listingPage.rowsInList).each(($row) => {
      if ($row.text().includes(editPostTitle)) {
        cy.wrap($row).find(Locators.postsModule.postStatus).should('contain', 'Published');
      }
    });
  }

  deleteAddedDraftPost(editPostTitle) {
    cy.get(Locators.listingPage.optionsOnExposeModal).contains('Delete').click();
    cy.get(Locators.listingPage.rowsInList).should('not.contain', editPostTitle);
  }
}
