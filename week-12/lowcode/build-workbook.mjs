import fs from 'node:fs/promises';
import {Workbook,SpreadsheetFile} from '@oai/artifact-tool';
const outputDir=process.argv[2] || './workbook-output';
await fs.mkdir(outputDir,{recursive:true});
const wb=Workbook.create();const s=wb.worksheets.add('Checker');
s.getRange('A1').values=[['Smart Campus availability']];
s.getRange('A2').values=[['Room A-101 (fictional)']];
s.getRange('A4:B4').values=[['Input','Edit column B']];
s.getRange('A6:B9').values=[['start','11:30'],['durationMinutes',60],['roomBlocked','no'],['now','09:00']];
s.getRange('A11:B11').values=[['Output','Calculated result']];
s.getRange('A12:A14').values=[['isAvailable'],['reasonCode'],['message']];
s.getRange('E6:G8').values=[['bookings','start','end'],['B1','10:00','11:00'],['B2','14:00','15:00']];
s.getRange('E11:F11').values=[['Calculation','Minutes / valid']];
s.getRange('E12:E15').values=[['start minutes'],['now minutes'],['end minutes'],['whole positive duration']];
s.getRange('A17').values=[['Edit B6:B9. Times use HH:MM.']];
s.getRange('A18').values=[['Checks do not add bookings.']];
s.getRange('E18').values=[['Source: Practice 12 README §3.1–3.5']];
function clock(cell){return `=IFERROR(IF(AND(LEN(${cell})=5,MID(${cell},3,1)=":",TEXT(VALUE(LEFT(${cell},2)),"00")=LEFT(${cell},2),TEXT(VALUE(RIGHT(${cell},2)),"00")=RIGHT(${cell},2),VALUE(LEFT(${cell},2))>=0,VALUE(LEFT(${cell},2))<=23,VALUE(RIGHT(${cell},2))>=0,VALUE(RIGHT(${cell},2))<=59),VALUE(LEFT(${cell},2))*60+VALUE(RIGHT(${cell},2)),-1),-1)`;}
const bookingMin=cell=>`(VALUE(LEFT(${cell},2))*60+VALUE(RIGHT(${cell},2)))`;
const formulas={
 F12:clock('B6'),F13:clock('B9'),
 F14:'=IF(ISNUMBER(B7),IF(B7=INT(B7),F12+B7,-1),-1)',
 F15:'=IF(ISNUMBER(B7),AND(B7=INT(B7),B7>0),FALSE)',
 B12:'=B13="available"',
 B13:`=IF(OR(F12<0,F13<0,NOT(F15),F14>1440),"invalid_time",IF(F12<=F13,"past_time",IF(B7>120,"too_long",IF(B8="yes","room_blocked",IF(OR(AND(F12<${bookingMin('$G$7')},F14>${bookingMin('$F$7')}),AND(F12<${bookingMin('$G$8')},F14>${bookingMin('$F$8')})),"overlap","available")))))`,
 B14:'=IF(B13="invalid_time","Enter valid HH:MM times and positive whole minutes ending by 24:00.",IF(B13="past_time","Choose a start time later than now.",IF(B13="too_long","A booking can last at most 120 minutes.",IF(B13="room_blocked","Room A-101 is blocked.",IF(B13="overlap","The interval overlaps an existing booking.","Room A-101 is available for this interval.")))))',
};
for(const [cell,formula] of Object.entries(formulas))s.getRange(cell).formulas=[[formula]];
s.getRange('A1:G18').format.font={name:'Arial',size:11};
s.getRange('A1').format.font={name:'Arial',size:16,bold:true};
s.getRange('A1:G18').format.rowHeight=25;
s.getRange('A1:A18').format.columnWidth=29;
s.getRange('B1:B18').format.columnWidth=46;
s.getRange('C1:D18').format.columnWidth=3;
s.getRange('E1:E18').format.columnWidth=31;
s.getRange('F1:G18').format.columnWidth=16;
for(const r of ['A4:B4','A11:B11','E6:G6','E11:F11'])s.getRange(r).format={fill:'#EEEEEE',font:{bold:true}};
s.getRange('B6:B9').format.borders={preset:'outside',style:'thin',color:'#A0A0A0'};
s.getRange('B6').setNumberFormat('@');s.getRange('B9').setNumberFormat('@');s.getRange('F7:G8').setNumberFormat('@');
s.getRange('B14').format.wrapText=true;s.getRange('A14:B14').format.rowHeight=58;
s.getRange('B8').dataValidation={rule:{type:'list',values:['no','yes']}};
wb.recalculate();
console.log((await wb.inspect({kind:'region',sheetId:'Checker',range:'A6:B14',maxChars:3000,tableMaxRows:12,tableMaxCols:2})).ndjson);
// Representative recalculation checks, restored to T1 before export.
const results=[];
for(const [id,start,duration,blocked,expected] of [['T1','11:30',60,'no','available'],['T2','10:30',60,'no','overlap'],['T3','11:30',60,'yes','room_blocked'],['T4','11:30',0,'no','invalid_time'],['T5','11:30',121,'no','too_long'],['T6','08:00',30,'no','past_time'],['T7','13:00',60,'no','available']]){
 s.getRange('B6:B8').values=[[start],[duration],[blocked]];wb.recalculate();results.push({id,expected,observed:s.getRange('B13').values[0][0]});
}
await fs.writeFile(outputDir+'/local-formula-checks.json',JSON.stringify(results,null,2));
s.getRange('B6:B9').values=[['11:30'],[60],['no'],['09:00']];wb.recalculate();
console.log((await wb.inspect({kind:'match',searchTerm:'#REF!|#DIV/0!|#VALUE!|#NAME\\?|#NUM!',options:{useRegex:true,maxResults:30},summary:'formula error scan'})).ndjson);
const image=await wb.render({sheetName:'Checker',range:'A1:G18',scale:1.5,format:'png'});await fs.writeFile(outputDir+'/checker-preview.png',new Uint8Array(await image.arrayBuffer()));
const xlsx=await SpreadsheetFile.exportXlsx(wb);await xlsx.save(outputDir+'/Smart_Campus_Lowcode.xlsx');
await fs.writeFile(outputDir+'/formulas.json',JSON.stringify(formulas,null,2));
console.log(JSON.stringify(results));
