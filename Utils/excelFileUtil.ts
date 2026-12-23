import xlsx from 'xlsx'
export class excelFileUtil
{
    // write method for excel
    public static getExcelData(Excelpath:string,SheetName:string)
    {
       try {
         const workbook=xlsx.readFile(Excelpath)
        //get sheets from work book
        const sheet= workbook.Sheets[SheetName]
        //convert All sheet datab into Json format
        const jsondata=xlsx.utils.sheet_to_json(sheet)
        return jsondata
        
       } catch (error) {
          console.log(error)
       }

       
    }
}