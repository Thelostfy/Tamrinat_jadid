let SavedNumbers = [];
function dragonpower(number) {
    if (number.length > 0) {
    SavedNumbers = number;
    let max = Math.max(...SavedNumbers);
    let min = Math.min(...SavedNumbers);
    let mohasebe = (max - min) ;
    console.log(`adad bozorgtar = ${max} , adad kochaktar ${min}, ekhtelaf = ${mohasebe}`);
}
else {    console.log("lotfan adadi bozorgtar az sefr vared konid");}
}
dragonpower([4,99,23,1]);