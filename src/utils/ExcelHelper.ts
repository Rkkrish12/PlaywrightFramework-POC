import XLSX from "xlsx";


export class ExcelHelper{

    static readExcel(filePath: string, sheetName: string) : Record<string, string>[]{

        const workbook =    XLSX.readFile(filePath); // here read the filepath and return the workbook
        const sheet = workbook.Sheets[sheetName]; // read the sheet from the workbook by passing sheet and return the sheet
        return XLSX.utils.sheet_to_json<Record<string, string>>(sheet, {defval: ""}); // sheet convert to JSON object by
           // XLSX utils and maintain the json object in the form of Record<string, string>[]

    }


}

