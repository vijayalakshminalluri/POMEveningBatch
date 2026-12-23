import path from 'node:path'
import {test} from '../Fixctures/ErpFixtures'
import { excelFileUtil } from '../Utils/excelFileUtil'

import { execFile } from 'node:child_process'
// read excel file path
let file=path.join(__dirname,"../Testdata/StockERp.xlsx")
// declare 2 vriables for store sheets
let supsheet:any
let cussheet:any
try {
    // read supplier data
    supsheet=excelFileUtil.getExcelData(file,"Supplier")
    // read customer sheet
    cussheet=excelFileUtil.getExcelData(file,'Customer')
} catch (error) {
    console.log('File Missing...')
}
//console.log(supsheet)
test.describe('Using Json File Data',()=>{
    for (const sup of supsheet) {
        test(`Validate Supplier Module ${sup.SupplierName}`,async({supplierpage})=>{
            await supplierpage.addSupplier(
                sup.SupplierName,
                sup.Address,
                sup.city,
                sup.Country,
                sup.cperson,
                sup.Pnumber,
                sup.Email,
                sup.mnumber,
                sup.Notes

            )
            await supplierpage.supplierTable()


        })
    }
    for (const cus of cussheet) {
        test(`Validate Customer ${cus.customerName}`,async({customerpage})=>{
            await customerpage.addCustomer(
                cus.customerName,
                cus.Address,
                cus.city,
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



