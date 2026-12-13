
updateDate = new Date();    
formattedDate = updateDate.getFullYear() + '-' + 
                        ('0' + (updateDate.getMonth() + 1)).slice(-2) + '-' + 
                        ('0' + updateDate.getDate()).slice(-2);
time_h = updateDate.getUTCHours();
time_m = updateDate.getUTCMinutes();
time_s = updateDate.getSeconds()
document.write("Last Update: " + formattedDate + "   " + time_h + ":" + time_m + ":" + time_s);

