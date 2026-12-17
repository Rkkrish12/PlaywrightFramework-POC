// npm install csv-parse package helps to cummunicate with .csv file to read and get the data for test file

import { parse } from "csv-parse/sync"; // parse helps to converting from csv test into structured data
import fs  from "fs"; // fs means filesystem , it`s build into Node.js 



 // fs.readFileSync() => read the file contents
   // parse => understand the csv structure and create records (Convert CSV text into an array of objects.)
  //  static =>	Call the method directly on the class
   // readCSV => 	Method name
   // filePath: =>  string	Takes a file path as text
   // Record<string, string>[]	=> Returns an array of objects with string keys and string values
   // 'utf-8' tells Node.js how to decode its contents into text.
   // Sync means execution waits until reading finishes.

export class CSVHelper {
   static readCSV(filePath : string) : Record<string, string>[]{

   
      return parse(fs.readFileSync(filePath, "utf-8") ,{ 
          columns : true ,
          skip_empty_lines : true,
          trim : true

      }) as Record<string, string>[];

   }

}


