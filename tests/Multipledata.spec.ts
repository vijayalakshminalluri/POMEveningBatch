import {test} from '../Fixctures/ErpFixtures'
import { CustomerPage } from '../Pages/CustomerPage'
import testdata from '../Testdata/ERP.json'
test.describe("using Json data file",()=>
{
    for (const sup of testdata.suppliers) {
        test(`validate supplier module ${sup.SupplierName}`, async({supplierpage})=>
        {
            await supplierpage.addSupplier(
                sup.SupplierName,
                sup.city,
                sup.Address,
                sup.Country,
                sup.cperson,
                sup.Pnumber,
                sup.Email,
                sup.mnumber,
                sup.Notes,
            )
            await supplierpage.supplierTable()
  
        })
        
    }

    for (const cus of testdata.Customers) {
        test(`validating customerpage ${cus.customerName}`,async({customerpage})=>
        {
            await customerpage.addCustomer(
                cus.customerName,
                cus.city,
                cus.Address,
                cus.Country,
                cus.cperson,
                cus.Pnumber,
                cus.Email,
                cus.mnumber,
                cus.Notes
            )
            await customerpage.customerTable()
  
        })
        
    }
})
