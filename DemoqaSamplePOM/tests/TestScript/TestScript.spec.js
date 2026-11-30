const {test, expect} = require('@playwright/test');
import { PageAction } from '../PageAction/PageAction.spec.js';

//require('../Screenshot.js');

test.describe('Demoqademo', () => {
    test('Demoqademo', async ({ page }) => {
        const pageActionref = new PageAction(page, expect);

        await pageActionref.launchbrowseandgotourl('https://demoqa.com/');
        await pageActionref.ClickonElement();
        //await pageActionref.waitforsometime(2000);
        await pageActionref.ClickOntextBox();
        await pageActionref.waitforsometime(2000);
        await pageActionref.enterfullname('Avishkar Vijay parbhane');
        await pageActionref.waitforsometime(2000);
        await pageActionref.enterEmail('avishkar@gamil.com');
        await pageActionref.waitforsometime(2000);
        await pageActionref.enterCurrentAddress('A/P vadgoan Rasai, Tal-shirur, dist-Pune, pin - 41221');
        await pageActionref.waitforsometime(2000);
        await pageActionref.enterPermanentAddress('A/P vadgoan Rasai, Tal-shirur, dist-Pune, pin - 41221');
        await pageActionref.waitforsometime(2000);
        await pageActionref.clickSubmit();
        //await pageActionref.waitforsometime(2000);
        await pageActionref.ClickCheckBox();
        //await pageActionref.waitforsometime(2000);
        await pageActionref.ClickPlusIcon();
        //await pageActionref.waitforsometime(2000);
        await pageActionref.ClickCheckIcon();
        //await pageActionref.waitforsometime(2000);
        await pageActionref.ClickRadioButton();
        //await pageActionref.waitforsometime(2000);
        await pageActionref.ClickYesRadioButton();
        await pageActionref.ClickWebTableButton();
        await pageActionref.waitforsometime(1000);
        await pageActionref.ClickAddNewRecordButton();
        await pageActionref.AddFirstName('ganesh');
        await pageActionref.AddLastName('borole');
        await pageActionref.waitforsometime(1000);
        await pageActionref.AddEmail('rama@gmail.com')
        await pageActionref.AddAge('21');
        await pageActionref.AddSalary('25000');
        await pageActionref.AddDepartment('it');
        await pageActionref.waitforsometime(1000);
        await pageActionref.ClickButton();
        await pageActionref.waitforsometime(1000);
 

    });
});