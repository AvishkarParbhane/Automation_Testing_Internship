import { PageObject } from "../PageObject/PageObject.spec";


 export class PageAction extends PageObject{

    constructor(page, expect){
        super(page, expect)
    }
    async ClickonElement(Elements){
        await this.Elemnets.click(Elements);
    }
    async ClickOntextBox(TextBox){
        await this.TextBox.click(TextBox);
    }

    async enterfullname(Fullname){
        await this.Fullname.fill(Fullname);
    }
    async enterEmail(Email){
        await this.Email.fill(Email);
    }
    async enterCurrentAddress(CurrentAddress){
        await this.CurrentAddress.fill(CurrentAddress);
    }
    async enterPermanentAddress(PermanentAddress){
        await this.PermanentAddress.fill(PermanentAddress);
    }
    async clickSubmit(Submit){
        await this.Submit.click(Submit);
    }
    async ClickCheckBox(CheckBox){
        await this.CheckBox.click(CheckBox);
    }
    async ClickPlusIcon(PlusIcon){
        await this.PlusIcon.click(PlusIcon);
    }
    async ClickCheckIcon(CheckIcon){
    await this.CheckIcon.click(CheckIcon);
    }
    async ClickRadioButton(RadioButton){
        await this.RadioButton.click(RadioButton);
    }
    async ClickYesRadioButton(YesRadioButton){
        await this.YesRadioButton.click(YesRadioButton);
    }
    async ClickWebTableButton(WebTableButton){
        await this.WebTableButton.click(WebTableButton);
    }
    async ClickAddNewRecordButton(AddNewRecordButton){
        await this.AddNewRecordButton.click(AddNewRecordButton);
    }
    async AddFirstName(FirstName){
        await this.FirstName.fill(FirstName);
    }
    async AddLastName(LastName){
        await this.LastName.fill(LastName);
    }
    async AddEmail(Email){
        await this.Email.fill(Email);
    }
    async AddAge(Age){
        await this.Age.fill(Age);
    }
    async AddSalary(Salary){
        await this.Salary.fill(Salary);
    }
    async AddDepartment(Department){
        await this.Department.fill(Department);
    }
    async ClickButton(Button){
        await this.Button.click(Button);
    }
}