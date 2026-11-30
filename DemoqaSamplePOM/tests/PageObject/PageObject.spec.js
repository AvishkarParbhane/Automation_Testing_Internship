import { BaseClass } from "../BaseLibrary/BaseClass.spec";


export class PageObject extends BaseClass{

        constructor(page, expect){
        super(page, expect);
        this.Elemnets = this.page.locator("xpath=//h5[text()='Elements']");
        this.TextBox = this.page.locator("xpath=//span[text()='Text Box']");
        this.Fullname = this.page.locator("xpath=//input[@id='userName']");
        this.Email = this.page.locator("xpath=//input[@placeholder='name@example.com']");
        this.CurrentAddress = this.page.locator("xpath=//textarea[@placeholder='Current Address']");
        this.PermanentAddress = this.page.locator("xpath=//textarea[@id='permanentAddress']");
        this.Submit = this.page.locator("xpath=//button[@id='submit']");
        this.CheckBox = this.page.locator("xpath=//span[text()='Check Box']");
        this.PlusIcon = this.page.locator("xpath=//span[@class='rc-tree-switcher rc-tree-switcher_close']");
        this.CheckIcon = this.page.locator("xpath=//span[@aria-label='Select Home']");
        this.RadioButton = this.page.locator("xpath=//span[text()='Radio Button']");
        this.YesRadioButton = this.page.locator("xpath=//input[@id='yesRadio']");
        this.WebTableButton = this.page.locator("xpath=//span[text()='Web Tables']");
        this.AddNewRecordButton = this.page.locator("xpath=//button[@id='addNewRecordButton']");
        this.FirstName = this.page.locator("xpath=//input[@id='firstName']");
        this.LastName = this.page.locator("xpath=//input[@id='lastName']");
        this.Email = this.page.locator("xpath=//input[@placeholder='name@example.com']")
        this.Age = this.page.locator("xpath=//input[@id='age']");
        this.Salary = this.page.locator("xpath=//input[@id='salary']");
        this.Department = this.page.locator("xpath=//input[@id='department']")
        this.Button = this.page.locator("xpath=//button[@id='submit']");






    }
}

   


    
